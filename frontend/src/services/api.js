const API_BASE_URL = 'http://localhost:5000';

export const checkHealth = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return { ok: true, data };
  } catch (error) {
    return { ok: false, error: 'Could not connect to the backend server. Is it running?' };
  }
};

export const rankResumes = async (jdFile, resumeFiles) => {
  const formData = new FormData();
  
  if (!jdFile) {
    throw new Error('Job Description file is required');
  }
  
  if (!resumeFiles || resumeFiles.length === 0) {
    throw new Error('At least one Resume file is required');
  }

  formData.append('jd', jdFile);
  
  resumeFiles.forEach(file => {
    formData.append('resumes', file);
  });
  
  try {
    const response = await fetch(`${API_BASE_URL}/api/rank`, {
      method: 'POST',
      body: formData
    });
    
    const data = await response.json();
    
    if (data.success) {
      return { success: true, data: data.ranked_resumes };
    } else {
      return { success: false, error: data.error };
    }
  } catch (error) {
    return { success: false, error: 'Failed to connect to API. Please check your backend server.' };
  }
};
