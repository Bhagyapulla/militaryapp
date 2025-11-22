from django.contrib import admin
from .models import Base, MilitaryAsset, MilitaryTransfer, Assignment

class MilitaryAssetAdmin(admin.ModelAdmin):
    list_display = ('name', 'asset_type', 'opening_balance', 'closing_balance')
    list_filter = ('asset_type',)
    search_fields = ('name',)


class MilitaryTransferAdmin(admin.ModelAdmin):
    list_display = ('asset', 'from_base', 'to_base', 'quantity', 'timestamp')
    list_filter = ('from_base', 'to_base')
    search_fields = ('asset__name',)


class AssignmentAdmin(admin.ModelAdmin):
    list_display = ('asset', 'assigned_to', 'quantity', 'timestamp')
    list_filter = ('asset',)
    search_fields = ('assigned_to', 'asset__name')


admin.site.register(Base)
admin.site.register(MilitaryAsset, MilitaryAssetAdmin)
admin.site.register(MilitaryTransfer, MilitaryTransferAdmin)
admin.site.register(Assignment, AssignmentAdmin)
