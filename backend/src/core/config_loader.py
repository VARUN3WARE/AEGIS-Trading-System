"""Configuration loader"""
import os
from pathlib import Path

class ConfigLoader:
    def __init__(self, env='development'):
        self.env = env
        self.config = {}
    
    def load(self):
        """Load configuration from environment files"""
        pass
