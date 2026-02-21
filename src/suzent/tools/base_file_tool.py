
from typing import Optional

from smolagents.tools import Tool

from suzent.tools.path_resolver import PathResolver


class BaseFileTool(Tool):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._resolver: Optional[PathResolver] = None

    def set_context(self, resolver: PathResolver) -&gt; None:
        self._resolver = resolver

