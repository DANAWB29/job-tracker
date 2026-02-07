from django.contrib import admin
from .models import Job


@admin.register(Job)
class JobAdmin(admin.ModelAdmin):
    list_display = ['title', 'company', 'status', 'applied_date', 'user', 'created_at']
    list_filter = ['status', 'applied_date', 'created_at']
    search_fields = ['title', 'company', 'notes']
    date_hierarchy = 'applied_date'
    ordering = ['-applied_date', '-created_at']