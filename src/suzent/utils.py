"""
Utility functions and classes for the Suzent server.

This module provides common utilities such as JSON serialization helpers
and other shared functionality.
"""

import asyncio
import json
import types
from dataclasses import asdict, is_dataclass
from json import JSONEncoder
from typing import Any, Coroutine, Optional, TypeVar

T = TypeVar('T')


class CustomJsonEncoder(JSONEncoder):
    """
    Custom JSON encoder to handle serialization of various object types,
    including dataclasses and exceptions.
    """

    def default(self, o: Any) -> Any:
        """
        Convert non-serializable objects to serializable format.

        Args:
            o: Object to serialize.

        Returns:
            Serializable representation of the object.
        """
        if is_dataclass(o):
            return asdict(o)
        if isinstance(o, Exception):
            # Handle exceptions more robustly
            return {
                "error_type": type(o).__name__,
                "message": str(o),
                "args": list(o.args) if hasattr(o, "args") else [],
            }
        if hasattr(o, "dict") and callable(o.dict):
            try:
                return o.dict()
            except Exception:
                pass  # Fall through to __dict__ handling
        if hasattr(o, "__dict__"):
            result = {}
            for k, v in o.__dict__.items():
                if k.startswith("_"):
                    continue
                try:
                    if self._is_json_serializable(v):
                        result[k] = v
                except Exception:
                    # Skip attributes that fail serialization check
                    continue
            return result if result else str(o)
        if isinstance(o, types.GeneratorType):
            return list(o)
        return super().default(o)

    def _is_json_serializable(self, value: Any) -> bool:
        """Check if a value is JSON serializable."""
        try:
            json.dumps(value)
            return True
        except (TypeError, OverflowError):
            return False


def to_serializable(obj: Any) -&gt; Any:
    """
    Recursively converts an object to a JSON-serializable format.

    Args:
        obj: Object to convert.

    Returns:
        JSON-serializable representation of the object.
    """
    return json.loads(json.dumps(obj, cls=CustomJsonEncoder))


def run_async(coroutine: Coroutine[Any, Any, T]) -&gt; T:
    """
    Run an async coroutine synchronously.

    This is a simple wrapper around asyncio.run() for running async functions
    from synchronous contexts.

    Args:
        coroutine: The async coroutine to run.

    Returns:
        The result of the coroutine.
    """
    return asyncio.run(coroutine)


def run_async_in_loop(
    coroutine: Coroutine[Any, Any, T],
    loop: asyncio.AbstractEventLoop,
    timeout: Optional[float] = None
) -&gt; T:
    """
    Run an async coroutine in a specific event loop from a synchronous context.

    This is useful for cross-thread communication where the event loop is
    running in a different thread.

    Args:
        coroutine: The async coroutine to run.
        loop: The event loop to use.
        timeout: Optional timeout in seconds.

    Returns:
        The result of the coroutine.
    """
    future = asyncio.run_coroutine_threadsafe(coroutine, loop)
    return future.result(timeout=timeout)


def get_or_create_event_loop() -&gt; asyncio.AbstractEventLoop:
    """
    Get the current event loop or create a new one if none exists.

    Returns:
        An asyncio event loop.
    """
    try:
        return asyncio.get_event_loop()
    except RuntimeError:
        loop = asyncio.new_event_loop()
        asyncio.set_event_loop(loop)
        return loop
