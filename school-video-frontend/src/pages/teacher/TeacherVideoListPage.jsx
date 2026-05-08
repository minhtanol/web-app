import { useEffect, useState } from 'react';
import {
  Table, Button, Badge, Card, Spinner, Alert, Modal, Form
} from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getTeacherVideos, deleteVideo, assignVideoToStudent } from '../../api/videoApi';
import { getStudents } from '../../api/userApi';
import { getTeacherEvaluations } from '../../api/evaluationApi';
import { useAuth } from '../../contexts/AuthContext';

const TeacherVideoListPage = () => {
  const [videos, setVideos] = useState([]);
  const [students, setStudents] = useState([]);
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const { user } = useAuth();
  const teacherId = user?.id;

  // Modal gán học sinh
  const [showAssign, setShowAssign] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState('');

  useEffect(() => {
    if (teacherId) {
      fetchVideos();
      getStudents().then(res => setStudents(res.data)).catch(console.error);
      getTeacherEvaluations(teacherId)
        .then(res => setEvaluations(res.data))
        .catch(console.error);
    }
  }, [teacherId]);

  const fetchVideos = async () => {
    try {
      const res = await getTeacherVideos(teacherId);
      setVideos(res.data);
    } catch {
      setMessage({ variant: 'danger', text: 'Không thể tải video' });
    } finally {
      setLoading(false);
    }
  };

  // Tìm tên học sinh từ ID
  const getStudentName = (studentId) => {
    if (!studentId) return null;
    const s = students.find(st => st.id === studentId);
    return s ? s.username : 'Không rõ';
  };

  // Kiểm tra xem video đã có đánh giá của teacher này chưa
  const getEvaluationForVideo = (videoId) => {
    return evaluations.find(ev => ev.videoId === videoId);
  };

  // Xóa video
  const handleDelete = async (id) => {
    if (!window.confirm('Xóa video này?')) return;
    await deleteVideo(id);
    setMessage({ variant: 'success', text: 'Đã xóa video' });
    fetchVideos();
  };

  // Mở modal gán
  const openAssignModal = (video) => {
    setSelectedVideo(video);
    setSelectedStudent(video.studentId ? video.studentId.toString() : '');
    setShowAssign(true);
  };

  // Xử lý gán học sinh
  const handleAssign = async () => {
    if (!selectedVideo || !selectedStudent) return;
    try {
      await assignVideoToStudent(selectedVideo.id, selectedStudent);
      setMessage({ variant: 'success', text: 'Đã gán học sinh' });
      setShowAssign(false);
      fetchVideos();
    } catch {
      setMessage({ variant: 'danger', text: 'Gán thất bại' });
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  return (
    <Card className="border-0 shadow-sm">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-bold text-dark">Video của tôi</h4>
        </div>

        {message && (
          <Alert variant={message.variant} dismissible onClose={() => setMessage(null)}>
            {message.text}
          </Alert>
        )}

        {/* ========== BẢNG DESKTOP ========== */}
        <div className="d-none d-md-block table-responsive">
          <Table hover className="align-middle">
            <thead className="table-light">
              <tr>
                <th>Tiêu đề</th>
                <th>Trạng thái</th>
                <th>Học sinh</th>
                <th>Đánh giá</th>
                <th className="text-end">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {videos.map(video => {
                const evaluation = getEvaluationForVideo(video.id);
                return (
                  <tr key={video.id}>
                    <td className="text-dark fw-semibold">{video.title}</td>
                    <td>
                      <Badge bg={video.status === 'APPROVED' ? 'success' : 'warning'} text="dark">
                        {video.status}
                      </Badge>
                    </td>
                    <td>
                      {video.studentId ? (
                        <span className="text-dark">{getStudentName(video.studentId)}</span>
                      ) : (
                        <span className="text-muted">Chưa gán</span>
                      )}
                    </td>
                    <td>
                      {evaluation ? (
                        <Link to={`/teacher/evaluation/${video.id}?edit=${evaluation.id}`}>
                          <Button variant="outline-warning" size="sm">
                            Sửa đánh giá
                          </Button>
                        </Link>
                      ) : (
                        <Link to={`/teacher/evaluation/${video.id}`}>
                          <Button variant="outline-secondary" size="sm">
                            Đánh giá
                          </Button>
                        </Link>
                      )}
                    </td>
                    <td className="text-end">
                      <Button
                        variant="outline-primary"
                        size="sm"
                        className="me-1"
                        onClick={() => openAssignModal(video)}
                      >
                        Gán
                      </Button>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleDelete(video.id)}
                      >
                        Xóa
                      </Button>
                    </td>
                  </tr>
                );
              })}
              {videos.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center text-muted py-4">
                    Chưa có video nào. <Link to="/teacher/upload">Tải lên ngay</Link>
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>

        {/* ========== DANH SÁCH MOBILE ========== */}
        <div className="d-md-none d-flex flex-column gap-3">
          {videos.map(video => {
            const evaluation = getEvaluationForVideo(video.id);
            return (
              <Card key={video.id} className="border-0 shadow-sm">
                <Card.Body>
                  <h6 className="fw-bold text-dark">{video.title}</h6>
                  <Badge
                    bg={video.status === 'APPROVED' ? 'success' : 'warning'}
                    className="mb-2"
                  >
                    {video.status}
                  </Badge>
                  <p className="text-muted mb-2">
                    {video.studentId
                      ? `Học sinh: ${getStudentName(video.studentId)}`
                      : 'Chưa gán'}
                  </p>
                  <div className="d-flex gap-2 flex-wrap">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => openAssignModal(video)}
                    >
                      Gán
                    </Button>
                    {evaluation ? (
                      <Link to={`/teacher/evaluation/${video.id}?edit=${evaluation.id}`}>
                        <Button variant="outline-warning" size="sm">
                          Sửa đánh giá
                        </Button>
                      </Link>
                    ) : (
                      <Link to={`/teacher/evaluation/${video.id}`}>
                        <Button variant="outline-secondary" size="sm">
                          Đánh giá
                        </Button>
                      </Link>
                    )}
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleDelete(video.id)}
                    >
                      Xóa
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            );
          })}
          {videos.length === 0 && (
            <p className="text-center text-muted">Chưa có video nào.</p>
          )}
        </div>
      </Card.Body>

      {/* ========== MODAL GÁN HỌC SINH ========== */}
      <Modal show={showAssign} onHide={() => setShowAssign(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Gán học sinh</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>
            Chọn học sinh cho video <strong>{selectedVideo?.title}</strong>:
          </p>
          <Form.Select
            value={selectedStudent}
            onChange={(e) => setSelectedStudent(e.target.value)}
          >
            <option value="">-- Chọn học sinh --</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.username} ({s.email})
              </option>
            ))}
          </Form.Select>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAssign(false)}>
            Hủy
          </Button>
          <Button variant="primary" onClick={handleAssign} disabled={!selectedStudent}>
            Gán
          </Button>
        </Modal.Footer>
      </Modal>
    </Card>
  );
};

export default TeacherVideoListPage;