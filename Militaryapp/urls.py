from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import AssetViewSet, TransferViewSet, AssignmentViewSet, dashboard_view, bases_list_view

router = DefaultRouter()
router.register(r'assets', AssetViewSet)
router.register(r'transfers', TransferViewSet)
router.register(r'assignments', AssignmentViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('dashboard/', dashboard_view, name='dashboard'),
    path('bases/', bases_list_view, name='bases'),
]
