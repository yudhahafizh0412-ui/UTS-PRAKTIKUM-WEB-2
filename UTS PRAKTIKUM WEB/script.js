let studentData = [];

const form = document.getElementById('studentForm');
const tableBody = document.querySelector('#studentTable tbody');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const newStudent = {
        nama: document.getElementById('namaLengkap').value,
        nim: document.getElementById('nim').value,
        semester: document.getElementById('semester').value,
        prodi: document.getElementById('programStudi').value,
        email: document.getElementById('email').value
    };

    console.log("--- Data Baru Terkirim ---");
    console.log("Data Mahasiswa:", newStudent);

    studentData.push(newStudent);
    console.log("Total Data di Array:", studentData.length); 

    updateStudentTable();

    form.reset();

    formMessage.style.display = 'block';
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 3000); 
});

function updateStudentTable() {
    tableBody.innerHTML = '';

    studentData.forEach((student, index) => {
        const row = tableBody.insertRow();

        let cellNo = row.insertCell();
        cellNo.textContent = index + 1;

        let cellNama = row.insertCell();
        cellNama.textContent = student.nama;

        let cellInfo = row.insertCell();
        cellInfo.classList.add('info-details');
        cellInfo.innerHTML = `
            <strong>Prodi:</strong> ${student.prodi} <br>
            <strong>Semester:</strong> ${student.semester}
        `;
    });
}

studentData.push({ nama: "Budi Santoso", nim: "20230001", semester: "3", prodi: "TI", email: "budi@mail.com" });
studentData.push({ nama: "Siti Norhaliza", nim: "20230002", semester: "4", prodi: "SI", email: "siti@mail.com" });
updateStudentTable(); 