
from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import MilitaryAsset, MilitaryTransfer, Assignment, Base
from .serializers import AssetSerializer, TransferSerializer, AssignmentSerializer, BaseSerializer

# ViewSets for CRUD operations
class AssetViewSet(viewsets.ModelViewSet):
    queryset = MilitaryAsset.objects.all()
    serializer_class = AssetSerializer

class TransferViewSet(viewsets.ModelViewSet):
    queryset = MilitaryTransfer.objects.all()
    serializer_class = TransferSerializer

class AssignmentViewSet(viewsets.ModelViewSet):
    queryset = Assignment.objects.all()
    serializer_class = AssignmentSerializer

# API to return list of all bases
@api_view(['GET'])
def bases_list_view(request):
    bases = Base.objects.all()
    serializer = BaseSerializer(bases, many=True)
    return Response(serializer.data)

# API to return dummy dashboard data (you can enhance later)
@api_view(['GET'])
def dashboard_view(request):
    return Response({
        "openingBalance": 100,
        "closingBalance": 120,
        "netMovement": {
            "purchases": 20,
            "transfersIn": 10,
            "transfersOut": 10,
            "total": 20
        },
        "assignedAssets": 30,
        "expendedAssets": 5,
        "recentTransfers": []
    })
