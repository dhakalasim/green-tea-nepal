from sqlalchemy import func, select
from sqlalchemy.orm import Session

from . import models, schemas


def create_event(db: Session, event: schemas.EventIn) -> models.Event:
    row = models.Event(**event.model_dump())
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


def _top_by_label(db: Session, event_type: str, label_col, limit: int = 10) -> list[schemas.Count]:
    rows = (
        db.execute(
            select(label_col.label("label"), func.count().label("count"))
            .where(models.Event.type == event_type, label_col.is_not(None))
            .group_by(label_col)
            .order_by(func.count().desc())
            .limit(limit)
        )
        .all()
    )
    return [schemas.Count(label=r.label, count=r.count) for r in rows]


def get_summary(db: Session) -> schemas.StatsSummary:
    total = db.scalar(select(func.count()).select_from(models.Event)) or 0
    unique_sessions = (
        db.scalar(
            select(func.count(func.distinct(models.Event.session_id))).where(
                models.Event.session_id.is_not(None)
            )
        )
        or 0
    )

    most_viewed = _top_by_label(db, "view", models.Event.tea_name)
    most_queued = _top_by_label(db, "add_to_queue", models.Event.tea_name)
    top_retailers = _top_by_label(db, "retailer_click", models.Event.retailer_label)

    recent_rows = db.execute(
        select(models.Event).order_by(models.Event.created_at.desc()).limit(20)
    ).scalars().all()
    recent = [
        schemas.RecentEvent(
            type=r.type, tea_name=r.tea_name, retailer_label=r.retailer_label, created_at=r.created_at
        )
        for r in recent_rows
    ]

    return schemas.StatsSummary(
        total_events=total,
        unique_sessions=unique_sessions,
        most_viewed=most_viewed,
        most_queued=most_queued,
        top_retailers=top_retailers,
        recent=recent,
    )
