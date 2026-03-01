import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Editor } from './pages/Editor';
import { Templates } from './pages/Templates';
import { useEffect, useRef } from 'react';
import { useResumeStore, createDefaultResume } from './store/useResumeStore';

export default function App() {
  const { resumes, addResume, setResumes } = useResumeStore();
  const initialized = useRef(false);

  useEffect(() => {
    // Deduplicate resumes by ID and fix 'default-id'
    let hasChanges = false;
    const processedResumes = resumes.map(r => {
      if (r.id === 'default-id') {
        hasChanges = true;
        return { ...r, id: crypto.randomUUID() };
      }
      return r;
    });

    const uniqueResumes = processedResumes.reduce((acc: any[], current) => {
      const x = acc.find(item => item.id === current.id);
      if (!x) {
        return acc.concat([current]);
      } else {
        hasChanges = true;
        return acc;
      }
    }, []);

    if (hasChanges) {
      setResumes(uniqueResumes);
    }

    if (!initialized.current && resumes.length === 0) {
      addResume(createDefaultResume());
      initialized.current = true;
    }
  }, [resumes.length, addResume]);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/editor" element={<Editor />} />
          <Route path="/editor/:id" element={<Editor />} />
        </Routes>
      </Layout>
    </Router>
  );
}
