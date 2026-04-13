#!/usr/bin/env python3
"""
Template for Notion upload - Replace [NOTION_API_KEY] with actual token
"""
import json
import os
import requests

# Replace with your Notion API key
NOTION_API_KEY = os.getenv('NOTION_API_KEY', '[NOTION_API_KEY]')
DATABASE_ID = os.getenv('NOTION_DATABASE_ID', '[DATABASE_ID]')

print("Notion upload template - Add your API key in environment variables")
