from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import PartnerWallet, WalletTransaction
from partners.models import Partner


# CREATE WALLET (auto if not exists)
@api_view(['POST'])
def create_wallet(request, partner_id):
    try:
        partner = Partner.objects.get(id=partner_id)
    except Partner.DoesNotExist:
        return Response({"error": "Partner not found"})

    wallet, created = PartnerWallet.objects.get_or_create(partner=partner)

    return Response({
        "message": "Wallet ready",
        "balance": wallet.balance
    })


# GET WALLET
@api_view(['GET'])
def get_wallet(request, partner_id):
    try:
        wallet = PartnerWallet.objects.get(partner_id=partner_id)
    except PartnerWallet.DoesNotExist:
        return Response({"error": "Wallet not found"})

    return Response({
        "balance": wallet.balance
    })


# CREDIT MONEY
@api_view(['POST'])
def credit_wallet(request, partner_id):
    amount = float(request.data.get('amount'))

    wallet = PartnerWallet.objects.get(partner_id=partner_id)

    wallet.balance += amount
    wallet.save()

    WalletTransaction.objects.create(
        wallet=wallet,
        amount=amount,
        transaction_type='credit',
        payment_method=request.data.get('method')
    )

    return Response({"message": "Amount credited", "balance": wallet.balance})


# DEBIT MONEY
@api_view(['POST'])
def debit_wallet(request, partner_id):
    amount = float(request.data.get('amount'))

    wallet = PartnerWallet.objects.get(partner_id=partner_id)

    if wallet.balance < amount:
        return Response({"error": "Insufficient balance"})

    wallet.balance -= amount
    wallet.save()

    WalletTransaction.objects.create(
        wallet=wallet,
        amount=amount,
        transaction_type='debit',
        payment_method=request.data.get('method')
    )

    return Response({"message": "Amount debited", "balance": wallet.balance})
# Create your views here.
