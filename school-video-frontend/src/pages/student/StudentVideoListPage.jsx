import { useEffect, useState } from 'react';
import { Card, Spinner } from 'react-bootstrap';
import { getStudentVideos } from '../../api/videoApi';
import { useAuth } from '../../contexts/AuthContext';

const StudentVideoListPage = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const studentId = user?.id;

  useEffect(() => {
    if (studentId) {
      getStudentVideos(studentId)
        .then(res => setVideos(res.data))
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [studentId]);

  if (loading) {
    return <div className="text-center py-5"><Spinner animation="border" variant="primary" /></div>;
  }

  return (
    <div>
      <h4 className="fw-bold text-dark mb-4">Video của tôi</h4>
      {videos.length === 0 ? (
        <p className="text-muted">Chưa có video nào được gán.</p>
      ) : (
        <div className="row g-4">
          {videos.map(video => (
            <div className="col-12 col-md-6 col-lg-4" key={video.id}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="text-dark">{video.title}</h5>
                  {video.description && <p className="text-muted small">{video.description}</p>}
                  <video controls className="w-100 rounded" crossOrigin="anonymous">
                    <source
                      src={`http://localhost:8080/api/videos/${video.id}/stream?token=${localStorage.getItem('accessToken')}`}
                      type="video/mp4"
                    />
                    Trình duyệt không hỗ trợ.
                  </video>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentVideoListPage;