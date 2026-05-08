import { useEffect, useState, useMemo } from 'react';
import {
  Table, Button, Form, InputGroup, Badge, Spinner,
  Alert, Card, Modal
} from 'react-bootstrap';
import {
  getUsers, lockUser, unlockUser, changeUserRole,
  createUser, updateUser
} from '../../api/userApi';

const UserManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [search, setSearch] = useState('');

  // Modal tạo user
  const [showCreate, setShowCreate] = useState(false);
  const [newUser, setNewUser] = useState({ username: '', email: '', password: '', role: 'STUDENT' });
  const [creating, setCreating] = useState(false);

  // Modal sửa user
  const [showEdit, setShowEdit] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({ username: '', email: '', password: '', role: '' });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    setLoading(true);
    getUsers()
      .then(res => setUsers(res.data))
      .catch(() => setMessage({ text: 'Không thể tải danh sách người dùng', variant: 'danger' }))
      .finally(() => setLoading(false));
  }, [refresh]);

  const filteredUsers = useMemo(() => {
    const q = search.toLowerCase();
    return users.filter(
      u => u.username.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    );
  }, [users, search]);

  useEffect(() => {
    if (message?.text) {
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  // ---- Các tác vụ quản lý user ----
  const handleLock = async (id) => {
    try {
      await lockUser(id);
      setMessage({ text: 'Đã khóa tài khoản', variant: 'success' });
      setRefresh(!refresh);
    } catch {
      setMessage({ text: 'Lỗi khi khóa', variant: 'danger' });
    }
  };

  const handleUnlock = async (id) => {
    try {
      await unlockUser(id);
      setMessage({ text: 'Đã mở khóa tài khoản', variant: 'success' });
      setRefresh(!refresh);
    } catch {
      setMessage({ text: 'Lỗi khi mở khóa', variant: 'danger' });
    }
  };

  const handleRoleChange = async (id, newRole) => {
    try {
      await changeUserRole(id, newRole);
      setMessage({ text: 'Đã cập nhật vai trò', variant: 'success' });
      setRefresh(!refresh);
    } catch {
      setMessage({ text: 'Lỗi khi cập nhật vai trò', variant: 'danger' });
    }
  };

  // ---- Tạo user mới ----
  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!newUser.username || !newUser.email || !newUser.password) return;
    setCreating(true);
    try {
      const res = await createUser(newUser);
      const userId = res.data?.userId;
      if (userId && newUser.role !== 'STUDENT') {
        await changeUserRole(userId, newUser.role);
      }
      setMessage({ text: 'Tạo tài khoản thành công', variant: 'success' });
      setShowCreate(false);
      setNewUser({ username: '', email: '', password: '', role: 'STUDENT' });
      setRefresh(!refresh);
    } catch (err) {
      setMessage({
        text: 'Tạo thất bại: ' + (err.response?.data?.message || err.message),
        variant: 'danger'
      });
    } finally {
      setCreating(false);
    }
  };

  // ---- Mở modal sửa ----
  const openEditModal = (user) => {
    setEditingUser(user);
    setEditForm({
      username: user.username,
      email: user.email,
      password: '',
      role: user.role
    });
    setShowEdit(true);
  };

  // ---- Lưu thay đổi sửa user ----
  const handleEditUser = async (e) => {
    e.preventDefault();
    if (!editForm.username || !editForm.email) return;
    setEditing(true);
    try {
      await updateUser(editingUser.id, editForm);
      setMessage({ text: 'Cập nhật thành công', variant: 'success' });
      setShowEdit(false);
      setRefresh(!refresh);
    } catch (err) {
      setMessage({ text: 'Cập nhật thất bại', variant: 'danger' });
    } finally {
      setEditing(false);
    }
  };

  // ---- Render ----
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
        {/* Header & controls */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
          <div>
            <h4 className="fw-bold text-dark">Quản lý người dùng</h4>
            <p className="text-muted mb-0">Quản lý tài khoản và phân quyền</p>
          </div>
          <div className="d-flex gap-2">
            <Button variant="primary" onClick={() => setShowCreate(true)}>
              + Thêm người dùng
            </Button>
            <InputGroup>
              <InputGroup.Text>🔍</InputGroup.Text>
              <Form.Control
                type="text"
                placeholder="Tìm kiếm..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </InputGroup>
            <Button variant="outline-secondary" onClick={() => setRefresh(!refresh)}>
              🔄 Refresh
            </Button>
          </div>
        </div>

        {/* Thông báo */}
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
                <th>Người dùng</th>
                <th>Vai trò</th>
                <th>Trạng thái</th>
                <th className="text-end">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <div
                        className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
                        style={{ width: 40, height: 40 }}
                      >
                        {u.username.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="mb-0 fw-semibold text-dark">{u.username}</p>
                        <small className="text-muted">{u.email}</small>
                      </div>
                    </div>
                  </td>
                  <td>
                    <Form.Select
                      size="sm"
                      value={u.role}
                      onChange={(e) => handleRoleChange(u.id, e.target.value)}
                      className="w-auto"
                    >
                      <option value="ADMIN">Admin</option>
                      <option value="TEACHER">Teacher</option>
                      <option value="STUDENT">Student</option>
                    </Form.Select>
                  </td>
                  <td>
                    <Badge bg={u.locked ? 'danger' : 'success'}>
                      {u.locked ? 'Đã khóa' : 'Hoạt động'}
                    </Badge>
                  </td>
                  <td className="text-end">
                    <Button
                      variant="outline-info"
                      size="sm"
                      className="me-1"
                      onClick={() => openEditModal(u)}
                    >
                      Sửa
                    </Button>
                    <Button
                      variant={u.locked ? 'outline-success' : 'outline-danger'}
                      size="sm"
                      onClick={() => (u.locked ? handleUnlock(u.id) : handleLock(u.id))}
                    >
                      {u.locked ? 'Mở khóa' : 'Khóa'}
                    </Button>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center text-muted py-4">
                    {users.length === 0
                      ? 'Chưa có người dùng nào.'
                      : 'Không tìm thấy kết quả phù hợp.'}
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>

        {/* ========== DANH SÁCH MOBILE ========== */}
        <div className="d-md-none d-flex flex-column gap-3">
          {filteredUsers.map((u) => (
            <Card key={u.id} className="border-0 shadow-sm">
              <Card.Body>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <div
                      className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: 40, height: 40 }}
                    >
                      {u.username.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="mb-0 fw-semibold text-dark">{u.username}</p>
                      <small className="text-muted">{u.email}</small>
                    </div>
                  </div>
                  <Badge bg={u.locked ? 'danger' : 'success'}>
                    {u.locked ? 'Đã khóa' : 'Hoạt động'}
                  </Badge>
                </div>
                <div className="d-flex justify-content-between">
                  <Form.Select
                    size="sm"
                    value={u.role}
                    onChange={(e) => handleRoleChange(u.id, e.target.value)}
                  >
                    <option value="ADMIN">Admin</option>
                    <option value="TEACHER">Teacher</option>
                    <option value="STUDENT">Student</option>
                  </Form.Select>
                  <div className="d-flex gap-2">
                    <Button
                      variant="outline-info"
                      size="sm"
                      onClick={() => openEditModal(u)}
                    >
                      Sửa
                    </Button>
                    <Button
                      variant={u.locked ? 'outline-success' : 'outline-danger'}
                      size="sm"
                      onClick={() => (u.locked ? handleUnlock(u.id) : handleLock(u.id))}
                    >
                      {u.locked ? 'Mở khóa' : 'Khóa'}
                    </Button>
                  </div>
                </div>
              </Card.Body>
            </Card>
          ))}
          {filteredUsers.length === 0 && (
            <p className="text-center text-muted">Không tìm thấy người dùng.</p>
          )}
        </div>

        {/* ========== MODAL TẠO USER ========== */}
        <Modal show={showCreate} onHide={() => setShowCreate(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>Tạo tài khoản mới</Modal.Title>
          </Modal.Header>
          <Form onSubmit={handleCreateUser}>
            <Modal.Body>
              <Form.Group className="mb-3">
                <Form.Label>Tên đăng nhập</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Nhập username"
                  value={newUser.username}
                  onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Nhập email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Mật khẩu</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Nhập mật khẩu"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  required
                />
              </Form.Group>
              <Form.Group>
                <Form.Label>Vai trò</Form.Label>
                <Form.Select
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                >
                  <option value="STUDENT">Học sinh</option>
                  <option value="TEACHER">Giáo viên</option>
                  <option value="ADMIN">Quản trị viên</option>
                </Form.Select>
              </Form.Group>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowCreate(false)}>Hủy</Button>
              <Button variant="primary" type="submit" disabled={creating}>
                {creating ? <Spinner animation="border" size="sm" /> : 'Tạo'}
              </Button>
            </Modal.Footer>
          </Form>
        </Modal>

        {/* ========== MODAL SỬA USER ========== */}
        <Modal show={showEdit} onHide={() => setShowEdit(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>Sửa thông tin người dùng</Modal.Title>
          </Modal.Header>
          <Form onSubmit={handleEditUser}>
            <Modal.Body>
              <Form.Group className="mb-3">
                <Form.Label>Tên đăng nhập</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Username"
                  value={editForm.username}
                  onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Mật khẩu mới (để trống nếu không đổi)</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Mật khẩu mới"
                  value={editForm.password}
                  onChange={(e) => setEditForm({ ...editForm, password: e.target.value })}
                />
              </Form.Group>
              <Form.Group>
                <Form.Label>Vai trò</Form.Label>
                <Form.Select
                  value={editForm.role}
                  onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                >
                  <option value="ADMIN">Admin</option>
                  <option value="TEACHER">Teacher</option>
                  <option value="STUDENT">Student</option>
                </Form.Select>
              </Form.Group>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowEdit(false)}>Hủy</Button>
              <Button variant="primary" type="submit" disabled={editing}>
                {editing ? <Spinner animation="border" size="sm" /> : 'Lưu thay đổi'}
              </Button>
            </Modal.Footer>
          </Form>
        </Modal>
      </Card.Body>
    </Card>
  );
};

export default UserManagementPage;