import { useEffect, useState } from 'react';
import { Table, Button, Badge, Card, Spinner } from 'react-bootstrap';
import { getAllVideos, approveVideo, deleteVideo } from '../../api/videoApi';

const AdminVideoListPage = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllVideos()
      .then(res => setVideos(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleApprove = async (id) => {
    try {
      await approveVideo(id);
      setVideos(prev => prev.map(v => v.id === id ? { ...v, status: 'APPROVED' } : v));
    } catch {}
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Xóa video này?')) return;
    try {
      await deleteVideo(id);
      setVideos(prev => prev.filter(v => v.id !== id));
    } catch {}
  };

  if (loading) {
    return <div className="text-center py-5"><Spinner animation="border" variant="primary" /></div>;
  }

  return (
    <Card className="border-0 shadow-sm">
      <Card.Body>
        <h4 className="fw-bold text-dark mb-4">Quản lý video</h4>
        <Table hover responsive>
          <thead className="table-light">
            <tr>
              <th>Tiêu đề</th>
              <th>Trạng thái</th>
              <th>Giáo viên</th>
              <th className="text-end">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {videos.map(v => (
              <tr key={v.id}>
                <td className="text-dark">{v.title}</td>
                <td>
                  <Badge bg={v.status === 'APPROVED' ? 'success' : 'warning'} text="dark">
                    {v.status}
                  </Badge>
                </td>
                <td>{v.teacherId}</td>
                <td className="text-end">
                  {v.status !== 'APPROVED' && (
                    <Button size="sm" variant="outline-success" className="me-1" onClick={() => handleApprove(v.id)}>
                      Duyệt
                    </Button>
                  )}
                  <Button size="sm" variant="outline-danger" onClick={() => handleDelete(v.id)}>
                    Xóa
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
};

export default AdminVideoListPage;