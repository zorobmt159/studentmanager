'use strict';

const $ = (id) => document.getElementById(id);
const API = '/api/students';
const API_CLASSES = '/api/classes';
const FIELDS = ['studentCode', 'fullName', 'email', 'phone', 'className'];

const state = {
  students: [],
  keyword: '',
  editId: null,
  busy: false
};

const txt = (v) => String(v ?? '').trim();
const norm = (v) => txt(v).toLocaleLowerCase('vi');

function esc(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showNotice(msg, isError = false) {
  const el = $('formNotice');
  if (!msg) {
    el.hidden = true;
    return;
  }
  el.textContent = msg;
  el.className = `notice${isError ? ' error' : ''}`;
  el.hidden = false;
}

async function api(path = '', options = {}, base = API) {
  const res = await fetch(base + path, {
    ...options,
    headers: {
      Accept: 'application/json',
      ...(options.body ? { 'Content-Type': 'application/json' } : {})
    }
  });
  if (!res.ok) {
    let detail = '';
    try {
      const data = await res.json();
      detail = data?.message || data?.detail || '';
    } catch { /* ignore */ }
    throw new Error(detail || `Yêu cầu thất bại (HTTP ${res.status})`);
  }
  return res.status === 204 ? null : res.json();
}

function resetForm() {
  state.editId = null;
  $('studentForm').reset();
  $('formTitle').textContent = 'Thêm sinh viên';
  $('submitBtn').textContent = 'Thêm sinh viên';
  showNotice('');
}

function renderTable() {
  const tbody = $('studentRows');
  tbody.replaceChildren();

  if (!state.students.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty">Không tìm thấy sinh viên nào</td></tr>';
    return;
  }

  for (const s of state.students) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${esc(txt(s.studentCode))}</td>
      <td>${esc(txt(s.fullName))}</td>
      <td>${esc(txt(s.email))}</td>
      <td>${esc(txt(s.phone))}</td>
      <td>${esc(txt(s.className))}</td>
      <td>
        <div class="actions">
          <button type="button" class="btn btn-edit" data-act="edit">Sửa</button>
          <button type="button" class="btn btn-delete" data-act="delete">Xóa</button>
        </div>
      </td>
    `;
    tr.querySelector('[data-act="edit"]').addEventListener('click', () => startEdit(s));
    tr.querySelector('[data-act="delete"]').addEventListener('click', () => deleteStudent(s));
    tbody.appendChild(tr);
  }
}

function startEdit(s) {
  state.editId = s.id;
  $('fStudentCode').value = s.studentCode ?? '';
  $('fFullName').value = s.fullName ?? '';
  $('fEmail').value = s.email ?? '';
  $('fPhone').value = s.phone ?? '';
  $('fClassName').value = s.className ?? '';
  $('formTitle').textContent = 'Sửa sinh viên';
  $('submitBtn').textContent = 'Lưu thay đổi';
  showNotice('');
  $('fStudentCode').focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deleteStudent(s) {
  if (!confirm(`Bạn có chắc chắn muốn xóa sinh viên ${txt(s.fullName)} (${txt(s.studentCode)})?`)) return;
  try {
    await api('/' + encodeURIComponent(s.id), { method: 'DELETE' });
    if (state.editId === s.id) resetForm();
    showNotice('Đã xóa sinh viên.');
    await loadData();
  } catch (err) {
    showNotice(err.message, true);
  }
}

async function loadData() {
  const kw = txt(state.keyword);
  const query = kw ? '?keyword=' + encodeURIComponent(kw) : '';
  try {
    const [students, classes] = await Promise.all([
      api(query, {}, API),
      api('', {}, API_CLASSES)
    ]);
    state.students = (Array.isArray(students) ? students : [])
      .sort((a, b) => txt(a.studentCode).localeCompare(txt(b.studentCode), 'vi', { numeric: true }));

    const list = $('classList');
    list.replaceChildren();
    if (Array.isArray(classes)) {
      for (const c of classes) {
        const opt = document.createElement('option');
        opt.value = txt(c.className);
        list.appendChild(opt);
      }
    }
    renderTable();
  } catch (err) {
    $('studentRows').innerHTML = `<tr><td colspan="6" class="empty">Lỗi tải dữ liệu: ${esc(err.message)}</td></tr>`;
  }
}

$('searchForm').addEventListener('submit', (e) => {
  e.preventDefault();
  state.keyword = $('keyword').value;
  loadData();
});

$('clearSearchBtn').addEventListener('click', () => {
  $('keyword').value = '';
  state.keyword = '';
  loadData();
});

$('cancelBtn').addEventListener('click', resetForm);

$('studentForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (state.busy) return;

  const payload = Object.fromEntries(FIELDS.map((f) => [f, txt($('studentForm').elements.namedItem(f).value)]));
  if (!payload.studentCode || !payload.fullName || !payload.email) {
    showNotice('Vui lòng nhập đầy đủ Mã sinh viên, Họ và tên và Email.', true);
    return;
  }

  if (state.students.some((s) => s.id !== state.editId && norm(s.studentCode) === norm(payload.studentCode))) {
    showNotice('Mã sinh viên đã tồn tại.', true);
    return;
  }

  state.busy = true;
  $('submitBtn').disabled = true;
  try {
    const id = state.editId;
    await api(id ? '/' + encodeURIComponent(id) : '', {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(payload)
    });
    resetForm();
    showNotice(id ? 'Đã cập nhật thông tin sinh viên.' : 'Đã thêm sinh viên mới.');
    await loadData();
  } catch (err) {
    showNotice(err.message, true);
  } finally {
    state.busy = false;
    $('submitBtn').disabled = false;
  }
});

loadData();
