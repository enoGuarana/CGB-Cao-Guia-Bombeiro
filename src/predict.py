"""Reserved interface for a future, validated video model.

The web dashboard uses instructor-entered behavioral ratings. This module does
not pretend to perform inference until a trained and evaluated model exists.
"""

from pathlib import Path


class CanineVisionPredictor:
    """Explicitly unavailable video predictor; no model is bundled."""

    def __init__(self, model_path=None):
        self.model_path = Path(model_path) if model_path else None

    def load_model(self):
        raise NotImplementedError(
            "No trained video model is included. Use the manual assessment dashboard "
            "until a model has been trained and validated with instructors."
        )

    def predict(self, video_path):
        """Do not return a synthetic probability for real training footage."""
        raise NotImplementedError(
            "Video inference is not available. No success probability was calculated."
        )

    def get_recommendation(self, prediction):
        """No automated aptitude verdict is provided by this prototype."""
        raise NotImplementedError(
            "Aptitude decisions require an instructor review and validated evidence."
        )