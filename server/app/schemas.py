from datetime import datetime
from typing import Literal, Optional

from pydantic import BaseModel


class EventIn(BaseModel):
    type: Literal["view", "add_to_queue", "retailer_click"]
    tea_id: Optional[int] = None
    tea_name: Optional[str] = None
    retailer_label: Optional[str] = None
    session_id: Optional[str] = None


class Count(BaseModel):
    label: str
    count: int


class RecentEvent(BaseModel):
    type: str
    tea_name: Optional[str] = None
    retailer_label: Optional[str] = None
    created_at: datetime


class StatsSummary(BaseModel):
    total_events: int
    unique_sessions: int
    most_viewed: list[Count]
    most_queued: list[Count]
    top_retailers: list[Count]
    recent: list[RecentEvent]
