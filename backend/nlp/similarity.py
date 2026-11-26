from sklearn.metrics.pairwise import cosine_similarity

def compute_similarity(tdidf):#Computes cosine similarity between two TF-IDF vectors
    similarity_matrix= cosine_similarity(tdidf)
    return similarity_matrix[0][1]
