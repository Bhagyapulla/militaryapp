from rest_framework import serializers
from .models import MilitaryAsset, MilitaryTransfer, Assignment,Base

class AssetSerializer(serializers.ModelSerializer):
    class Meta:
        model = MilitaryAsset
        fields = '__all__'

class TransferSerializer(serializers.ModelSerializer):
    class Meta:
        model = MilitaryTransfer
        fields = '__all__'

class AssignmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Assignment
        fields = '__all__'
class BaseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Base
        fields = '__all__'
