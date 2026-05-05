import os
import sys
import json

# Add the backend directory to sys.path to allow absolute imports for the script
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from services.vector_store import vector_store

def seed_database():
    json_path = os.path.join(os.path.dirname(__file__), 'medical_knowledge.json')
    
    with open(json_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
        
    documents = []
    metadatas = []
    ids = []
    
    for item in data:
        documents.append(item['text'])
        metadatas.append({
            "severity_tier": item['severity_tier'],
            "keywords": item['keywords']
        })
        ids.append(item['id'])
        
    print(f"Embedding and indexing {len(documents)} medical records...")
    
    try:
        vector_store.add_documents(documents=documents, metadatas=metadatas, ids=ids)
        print("Successfully seeded the medical knowledge vector store.")
    except Exception as e:
        print(f"Error seeding database: {e}")

if __name__ == "__main__":
    seed_database()
