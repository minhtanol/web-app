import { useState, useEffect } from 'react';
import { Form, Button, Card, Spinner, Alert } from 'react-bootstrap';
import { uploadVideo } from '../../api/videoApi';
import { getStudents } from '../../api/userApi';
import { useAuth } from '../../contexts/AuthContext';

const UploadVideoPage = () => {
  const { user } = useAuth();
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [studentId, setStudentId] = useState('');
  const [students, setStudents] = useState([]);
  const [message, setMessage] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    getStudents()
      .then(res => setStudents(res.data))
      .catch(console.error);
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !user?.id) return;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title);
    formData.append('description', description);
    formData.append('teacherId', user.id);
    if (studentId) formData.append('studentId', studentId);

    setUploading(true);
    try {
      await uploadVideo(formData);
      setMessage({ variant: 'success', text: 'Tải lên thành công!' });
      setTitle('');
      setDescription('');
      setStudentId('');
      setFile(null);
    } catch (err) {
      setMessage({ variant: 'danger', text: 'Tải lên thất bại: ' + (err.response?.data?.error || err.message) });
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card className="border-0 shadow-sm">
      <Card.Body>
        <h4 className="fw-bold text-dark mb-4">Tải lên video</h4>
        {message && (
          <Alert variant={message.variant} dismissible onClose={() => setMessage(null)}>
            {message.text}
          </Alert>
        )}
        <Form onSubmit={handleUpload}>
          <Form.Group className="mb-3">
            <Form.Label>Tiêu đề</Form.Label>
            <Form.Control type="text" placeholder="Nhập tiêu đề video" value={title} onChange={e => setTitle(e.target.value)} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Mô tả</Form.Label>
            <Form.Control as="textarea" rows={3} value={description} onChange={e => setDescription(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Gán cho học sinh</Form.Label>
            <Form.Select value={studentId} onChange={e => setStudentId(e.target.value)}>
              <option value="">-- Chọn học sinh (không bắt buộc) --</option>
              {students.map(s => (
                <option key={s.id} value={s.id}>{s.username} ({s.email})</option>
              ))}
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>File video</Form.Label>
            <Form.Control type="file" accept="video/*" onChange={e => setFile(e.target.files[0])} required />
          </Form.Group>
          <Button variant="primary" type="submit" disabled={uploading} className="w-100">
            {uploading ? <Spinner animation="border" size="sm" /> : 'Tải lên'}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default UploadVideoPage;