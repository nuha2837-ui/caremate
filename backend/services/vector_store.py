import chromadb
from core.config import settings
from services.llm_client import llm_client

class VectorStore:
    def __init__(self):
        self.client = chromadb.PersistentClient(path=settings.CHROMADB_PERSIST_DIRECTORY)
        self.collection_name = "medical_knowledge_base"
        
        # We enforce cosine similarity to easily calculate a 0-1 confidence score (1 - distance)
        self.collection = self.client.get_or_create_collection(
            name=self.collection_name,
            metadata={"hnsw:space": "cosine"}
        )
        
        # Critical Tier-0 emergency triggers mapped exactly from the spec
        self.emergency_keywords = [
            "myocardial infarction", "anaphylaxis", "stroke", 
            "cardiac arrest", "suicide", "hemorrhage"
        ]

    def add_documents(self, documents: list[str], metadatas: list[dict], ids: list[str]):
        """Generate Google embeddings and index documents into ChromaDB."""
        embeddings = [llm_client.generate_embeddings(text) for text in documents]
        self.collection.add(
            embeddings=embeddings,
            documents=documents,
            metadatas=metadatas,
            ids=ids
        )

    def search_symptoms(self, query: str, n_results: int = 3):
        """
        Retrieves relevant medical context based on symptom query.
        Implements the Safety Gate by evaluating the retrieved context for red-flag severity terms.
        """
        query_embedding = llm_client.generate_embeddings(query)
        
        results = self.collection.query(
            query_embeddings=[query_embedding],
            n_results=n_results
        )
        
        retrieved_docs = results['documents'][0] if results['documents'] else []
        retrieved_metadatas = results['metadatas'][0] if results['metadatas'] else []
        distances = results['distances'][0] if results['distances'] else []
        
        is_emergency = False
        emergency_triggers = []
        formatted_results = []
        
        for i in range(len(retrieved_docs)):
            doc_text = retrieved_docs[i]
            metadata = retrieved_metadatas[i]
            # Cosine distance to similarity score
            confidence_score = 1.0 - distances[i] 
            
            # --- SAFETY GATE EVALUATION ---
            # If the RAG context itself contains Tier-0 medical conditions,
            # or if the metadata explicitly marks it as Tier-0
            doc_lower = doc_text.lower()
            if metadata.get('severity_tier') == 0:
                is_emergency = True
                
            for keyword in self.emergency_keywords:
                if keyword in doc_lower:
                    is_emergency = True
                    emergency_triggers.append(keyword)
            
            formatted_results.append({
                "text": doc_text,
                "metadata": metadata,
                "confidence_score": confidence_score
            })
                    
        return {
            "safety_gate": {
                "triggered": is_emergency,
                "triggers_found": list(set(emergency_triggers))
            },
            "top_matches": formatted_results
        }

# Singleton instance replaces the older chromadb_client
vector_store = VectorStore()
