import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useResumeStore, createDefaultResume } from '../store/useResumeStore';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/Card';
import { Plus, FileText, Trash2, Edit3, Share2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export const Dashboard = () => {
  const { resumes, deleteResume, setCurrentResume } = useResumeStore();
  const navigate = useNavigate();

  const handleCreateNew = () => {
    const newResume = {
      ...createDefaultResume(),
      title: 'Untitled Resume',
      updatedAt: new Date().toISOString(),
    };
    setCurrentResume(newResume);
    navigate(`/editor/${newResume.id}`);
  };

  const handleEdit = (resume: any) => {
    setCurrentResume(resume);
    navigate(`/editor/${resume.id}`);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl mb-2">My Resumes</h1>
          <p className="text-lg font-medium opacity-60">Manage and edit your professional profiles.</p>
        </div>
        <Button onClick={handleCreateNew} className="gap-2">
          <Plus size={20} />
          Create New Resume
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {resumes.map((resume) => (
          <Card key={resume.id} className="brutal-card-hover group">
            <CardHeader className="bg-brutal-blue/10">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-white border-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <FileText size={24} />
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteResume(resume.id)}
                    className="text-brutal-red hover:bg-brutal-red/10"
                  >
                    <Trash2 size={18} />
                  </Button>
                </div>
              </div>
              <CardTitle className="mt-4 truncate">{resume.title}</CardTitle>
              <p className="text-xs font-bold uppercase opacity-50 mt-1">
                Updated {formatDistanceToNow(new Date(resume.updatedAt))} ago
              </p>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-brutal-yellow border-2 border-black text-[10px] font-black uppercase">
                  {resume.template}
                </span>
                <span className="px-2 py-1 bg-brutal-green border-2 border-black text-[10px] font-black uppercase">
                  PDF Ready
                </span>
              </div>
            </CardContent>
            <CardFooter className="grid grid-cols-2 gap-4">
              <Button
                variant="outline"
                className="w-full gap-2"
                onClick={() => handleEdit(resume)}
              >
                <Edit3 size={16} />
                Edit
              </Button>
              <Button
                variant="secondary"
                className="w-full gap-2"
              >
                <Share2 size={16} />
                Share
              </Button>
            </CardFooter>
          </Card>
        ))}

        {resumes.length === 0 && (
          <div className="col-span-full py-20 border-4 border-dashed border-black/20 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-black/5 rounded-full flex items-center justify-center mb-4">
              <FileText size={40} className="opacity-20" />
            </div>
            <h3 className="text-2xl opacity-40">No resumes yet</h3>
            <p className="opacity-40 mb-6">Start by creating your first professional profile.</p>
            <Button onClick={handleCreateNew} variant="outline">
              Create First Resume
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
