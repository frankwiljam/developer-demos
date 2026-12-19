"""Compatibility entry point for the original command and imports."""

from file_harbor import organize, plan
from file_harbor.cli import main
from file_harbor.reports import report
from file_harbor.sample import demo

__all__ = ["organize", "plan", "report", "demo"]

if __name__ == "__main__":
    main()
