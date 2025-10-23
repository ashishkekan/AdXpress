from django.db import models

class Design(models.Model):
    name = models.CharField(max_length=255)
    content = models.TextField()  # JSON string of canvas data
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
