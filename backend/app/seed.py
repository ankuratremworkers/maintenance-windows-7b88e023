"""One-shot seeder — inserts ~6 sample maintenance windows if the table is empty."""

from __future__ import annotations

from datetime import datetime, timedelta, timezone

from sqlalchemy.orm import Session

from app.models import MaintenanceWindow


def seed_if_empty(db: Session) -> None:
    if db.query(MaintenanceWindow).first() is not None:
        return

    # Anchor the samples relative to "now" so the demo always spans
    # past / current / future — regardless of when the app first boots.
    now = datetime.now(timezone.utc).replace(microsecond=0, tzinfo=None)

    samples = [
        MaintenanceWindow(
            title="Storage array firmware upgrade",
            site="London DC",
            starts_at=now - timedelta(days=7, hours=3),
            status="completed",
        ),
        MaintenanceWindow(
            title="Core switch replacement",
            site="Frankfurt DC",
            starts_at=now - timedelta(days=2),
            status="completed",
        ),
        MaintenanceWindow(
            title="Kubernetes control-plane patching",
            site="eu-west-1",
            starts_at=now - timedelta(hours=1),
            status="in_progress",
        ),
        MaintenanceWindow(
            title="Postgres primary failover drill",
            site="us-east-1",
            starts_at=now + timedelta(days=1, hours=4),
            status="scheduled",
        ),
        MaintenanceWindow(
            title="Edge CDN certificate rotation",
            site="global-edge",
            starts_at=now + timedelta(days=3),
            status="scheduled",
        ),
        MaintenanceWindow(
            title="Legacy VPN decommission window",
            site="Singapore DC",
            starts_at=now + timedelta(days=10),
            status="cancelled",
        ),
    ]

    db.add_all(samples)
    db.commit()
