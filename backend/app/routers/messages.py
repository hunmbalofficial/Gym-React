from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from math import ceil
from app.database import get_db
from app.models.models import Message, User
from app.schemas.schemas import (
    MessageCreate, MessageResponse, MessageDetail, PaginatedResponse
)
from app.utils.dependencies import get_current_active_user

router = APIRouter(prefix="/messages", tags=["Messages"])

@router.get("/", response_model=PaginatedResponse)
def get_messages(
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    folder: str = Query("inbox", regex="^(inbox|sent)$"),
    unread_only: bool = False,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if folder == "inbox":
        query = db.query(Message).filter(Message.recipient_id == current_user.id)
    else:
        query = db.query(Message).filter(Message.sender_id == current_user.id)
    
    if unread_only and folder == "inbox":
        query = query.filter(Message.is_read == False)
    
    total = query.count()
    total_pages = ceil(total / page_size)
    messages = query.order_by(Message.created_at.desc()).offset((page - 1) * page_size).limit(page_size).all()
    
    return {
        "items": messages,
        "total": total,
        "page": page,
        "page_size": page_size,
        "total_pages": total_pages
    }

@router.get("/unread-count")
def get_unread_count(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    count = db.query(Message).filter(
        Message.recipient_id == current_user.id,
        Message.is_read == False
    ).count()
    return {"unread_count": count}

@router.get("/{message_id}", response_model=MessageDetail)
def get_message(
    message_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    message = db.query(Message).filter(Message.id == message_id).first()
    if not message:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Message not found"
        )
    
    # Check access
    if message.sender_id != current_user.id and message.recipient_id != current_user.id:
        if current_user.role != "admin":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not authorized to view this message"
            )
    
    # Mark as read
    if message.recipient_id == current_user.id and not message.is_read:
        message.is_read = True
        db.commit()
    
    return message

@router.post("/", response_model=MessageResponse, status_code=status.HTTP_201_CREATED)
def send_message(
    message_data: MessageCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Check recipient exists
    recipient = db.query(User).filter(User.id == message_data.recipient_id).first()
    if not recipient:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Recipient not found"
        )
    
    message = Message(
        sender_id=current_user.id,
        recipient_id=message_data.recipient_id,
        subject=message_data.subject,
        content=message_data.content
    )
    db.add(message)
    db.commit()
    db.refresh(message)
    return message

@router.delete("/{message_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_message(
    message_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    message = db.query(Message).filter(Message.id == message_id).first()
    if not message:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Message not found"
        )
    
    # Check ownership
    if message.sender_id != current_user.id and message.recipient_id != current_user.id:
        if current_user.role != "admin":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not authorized to delete this message"
            )
    
    db.delete(message)
    db.commit()
    return None
