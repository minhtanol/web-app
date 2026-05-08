import { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { Form, Button, Card, Alert, Spinner } from 'react-bootstrap';
import { createEvaluation, updateEvaluation, getEvaluationById } from '../../api/evaluationApi';
import { getStudents } from '../../api/userApi';
import { useAuth } from '../../contexts/AuthContext';

const EvaluationFormPage = () => {
  const { videoId } = useParams();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit'); // evaluationId nếu đang sửa
  const { user } = useAuth();
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    videoId: Number(videoId),
    studentId: '',
    teacherId: user?.id,
    score: '',
    comment: '',
    completionLevel: 'IN_PROGRESS',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(false);

  useEffect(() => {
    getStudents().then(res => setStudents(res.data)).catch(console.error);
    if (editId) {
      setLoadingData(true);
      getEvaluationById(editId)
        .then(res => {
          const ev = res.data;
          setForm({
            videoId: Number(videoId),
            studentId: ev.studentId.toString(),
            teacherId: ev.teacherId,
            score: ev.score || '',
            comment: ev.comment || '',
            completionLevel: ev.completionLevel,
          });
        })
        .catch(() => setError('Không tìm thấy đánh giá để sửa'))
        .finally(() => setLoadingData(false));
    }
  }, [editId, videoId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.studentId) return;
    setLoading(true);
    setError('');
    try {
      if (editId) {
        await updateEvaluation(editId, form);
        alert('Đánh giá đã được cập nhật!');
      } else {
        await createEvaluation(form);
        alert('Đánh giá đã được lưu!');
      }
      navigate('/teacher/videos');
    } catch (err) {
      setError(err.response?.data?.error || 'Thao tác thất bại');
    } finally {
      setLoading(false);
    }
  };

  if (loadingData) return <div className="text-center py-5"><Spinner animation="border" /></div>;

  return (
    <Card className="border-0 shadow-sm">
      <Card.Body>
        <h4 className="fw-bold text-dark mb-4">
          {editId ? 'Sửa đánh giá' : 'Tạo đánh giá'} cho video #{videoId}
        </h4>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Học sinh</Form.Label>
            <Form.Select name="studentId" value={form.studentId} onChange={handleChange} required>
              <option value="">-- Chọn học sinh --</option>
              {students.map(s => (
                <option key={s.id} value={s.id}>{s.username} ({s.email})</option>
              ))}
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Điểm (0-10)</Form.Label>
            <Form.Control type="number" step="0.1" min="0" max="10" name="score" value={form.score} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Nhận xét</Form.Label>
            <Form.Control as="textarea" rows={3} name="comment" value={form.comment} onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Mức độ hoàn thành</Form.Label>
            <Form.Select name="completionLevel" value={form.completionLevel} onChange={handleChange}>
              <option value="NOT_STARTED">Chưa bắt đầu</option>
              <option value="IN_PROGRESS">Đang thực hiện</option>
              <option value="COMPLETED">Hoàn thành</option>
            </Form.Select>
          </Form.Group>
          <Button variant={editId ? 'warning' : 'success'} type="submit" disabled={loading} className="w-100">
            {loading ? <Spinner animation="border" size="sm" /> : editId ? 'Cập nhật đánh giá' : 'Lưu đánh giá'}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default EvaluationFormPage;