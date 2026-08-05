"""GET /api/maintenance-windows — read-only list, ordered by starts_at ascending."""

from __future__ import annotations

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import MaintenanceWindow
from app.schemas import MaintenanceWindowRead

router = APIRouter()


@router.get("/maintenance-windows", response_model=list[MaintenanceWindowRead])
def list_maintenance_windows(db: Session = Depends(get_db)) -> list[MaintenanceWindow]:
    return (
        db.query(MaintenanceWindow)
        .order_by(MaintenanceWindow.starts_at.asc(), MaintenanceWindow.id.asc())
        .all()
    )
