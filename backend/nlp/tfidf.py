from sklearn.feature_extraction.text import TfidfVectorizer

def get_tfidf_vectors(texts): #Takes a list of texts and  returns TF-IDF vectors
    vectorizer= TfidfVectorizer(ngram_range=(1,2)) #Captures unigram and bigram phrases
    vectors= vectorizer.fit_transform(texts)
    return vectors, vectorizer