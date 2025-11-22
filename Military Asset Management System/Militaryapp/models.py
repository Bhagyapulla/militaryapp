
from django.db import models

class Base(models.Model):
    name = models.CharField(max_length=100)

class MilitaryAsset(models.Model):
    name = models.CharField(max_length=100)
    asset_type = models.CharField(max_length=50)
    opening_balance = models.IntegerField(default=0)
    closing_balance = models.IntegerField(default=0)
    description = models.TextField(blank=True, null=True)


class MilitaryTransfer(models.Model):
    asset = models.ForeignKey(MilitaryAsset, on_delete=models.CASCADE)
    from_base = models.ForeignKey(Base, related_name='transfers_out', on_delete=models.CASCADE)
    to_base = models.ForeignKey(Base, related_name='transfers_in', on_delete=models.CASCADE)
    quantity = models.IntegerField()
    timestamp = models.DateTimeField(auto_now_add=True)

class Assignment(models.Model):
    asset = models.ForeignKey(MilitaryAsset, on_delete=models.CASCADE)
    assigned_to = models.CharField(max_length=100)
    quantity = models.IntegerField()
    timestamp = models.DateTimeField(auto_now_add=True)
