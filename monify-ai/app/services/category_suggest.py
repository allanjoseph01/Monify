from sqlalchemy.orm import Session
from sqlalchemy import text
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from app.schemas.responses import SuggestResponse, CategorySuggestion

def suggest_categories(db: Session, user_id: int, description: str) -> SuggestResponse:
    # Fetch training data
    query = text("""
        SELECT 
            fr.description,
            fr."categoryId" as category_id,
            c.name as category_name,
            c.color,
            c.icon
        FROM financial_records fr
        JOIN categories c ON fr."categoryId" = c.id
        WHERE fr."createdById" = :user_id
            AND fr."deletedAt" IS NULL
            AND c."deletedAt" IS NULL
            AND fr.description IS NOT NULL
            AND fr.description != ''
    """)
    
    records = db.execute(query, {"user_id": user_id}).fetchall()
    
    # Fallback if not enough data
    if len(records) < 10:
        cat_query = text("SELECT id, name, color, icon FROM categories WHERE \"deletedAt\" IS NULL")
        all_cats = db.execute(cat_query).fetchall()
        
        suggestions = [
            CategorySuggestion(
                category_id=row[0],
                category_name=row[1],
                confidence=round(1.0 / len(all_cats), 2) if all_cats else 0,
                color=row[2],
                icon=row[3]
            ) for row in all_cats[:3]
        ]
        return SuggestResponse(description=description, suggestions=suggestions)

    # Prepare data for ML
    descriptions = [r[0] for r in records]
    category_ids = [r[1] for r in records]
    
    # Map cat_id to info for final response
    cat_info = {r[1]: {"name": r[2], "color": r[3], "icon": r[4]} for r in records}
    
    # Train Model
    vectorizer = TfidfVectorizer()
    X = vectorizer.fit_transform(descriptions)
    
    clf = MultinomialNB(fit_prior=False)
    clf.fit(X, category_ids)
    
    # Predict
    X_input = vectorizer.transform([description])
    probs = clf.predict_proba(X_input)[0]
    classes = clf.classes_
    
    # Get top 3
    top_indices = probs.argsort()[-3:][::-1]
    
    suggestions = []
    for idx in top_indices:
        cat_id = classes[idx]
        info = cat_info.get(cat_id)
        if info:
            suggestions.append(CategorySuggestion(
                category_id=cat_id,
                category_name=info["name"],
                confidence=round(float(probs[idx]), 2),
                color=info["color"],
                icon=info["icon"]
            ))
            
    return SuggestResponse(description=description, suggestions=suggestions)
