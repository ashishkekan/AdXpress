from django.core.management.base import BaseCommand
from designer.models import Design
import json

class Command(BaseCommand):
    help = 'Generates dummy design data'

    def handle(self, *args, **options):
        for i in range(5):
            dummy_content = json.dumps({
                "elements": [
                    {"type": "text", "content": f"Dummy Text {i}", "x": 10, "y": 10},
                    {"type": "shape", "shape": "rect", "x": 50, "y": 50, "width": 100, "height": 100}
                ]
            })
            Design.objects.create(name=f"Dummy Design {i+1}", content=dummy_content)
        self.stdout.write(self.style.SUCCESS('Successfully generated 5 dummy designs'))
