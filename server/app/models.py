from sqlalchemy import Column, DateTime, Integer, String, func

from .database import Base

EVENT_TYPES = ("view", "add_to_queue", "retailer_click")


class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    type = Column(String, nullable=False, index=True)
    tea_id = Column(Integer, nullable=True, index=True)
    tea_name = Column(String, nullable=True)
    retailer_label = Column(String, nullable=True, index=True)
    session_id = Column(String, nullable=True, index=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), index=True)
