import { useEffect, useState } from 'react';
import { ListGroup, Spinner } from 'react-bootstrap';
import { getStudentEvaluations } from '../../api/evaluationApi';
import { useAuth } from '../../contexts/AuthContext';

const StudentEvaluationsPage = () => {
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const studentId = user?.id;

  useEffect(() => {
    if (studentId) {
      getStudentEvaluations(studentId)
        .then(res => setEvaluations(res.data))
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [studentId]);

  if (loading) {
    return <div className="text-center py-5"><Spinner animation="border" variant="primary" /></div>;
  }

  return (
    <div>
      <h4 className="fw-bold text-dark mb-4">Đánh giá của tôi</h4>
      {evaluations.length === 0 ? (
        <p className="text-muted">Chưa có đánh giá nào.</p>
      ) : (
        <ListGroup>
          {evaluations.map(ev => (
            <ListGroup.Item key={ev.id} className="d-flex flex-column">
              <span><strong>Video ID:</strong> {ev.videoId}</span>
              <span><strong>Điểm:</strong> {ev.score}</span>
              <span><strong>Nhận xét:</strong> {ev.comment || 'Không có'}</span>
              <span><strong>Mức độ:</strong> {ev.completionLevel}</span>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </div>
  );
};

export default StudentEvaluationsPage;