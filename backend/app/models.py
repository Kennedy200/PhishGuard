from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.sql import func
from .database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)

class Scan(Base):
    __tablename__ = "scans"

    id = Column(Integer, primary_key=True, index=True)
    url = Column(String)
    status = Column(String)
    confidence = Column(String)
    risk_score = Column(Integer)
    model_used = Column(String)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationship to User
    user_id = Column(Integer, ForeignKey("users.id"))