const timesheets = [
    { id: 1, name: "Timesheet de João", status: "pending" },
    { id: 2, name: "Timesheet de Maria", status: "pending" }
];

const feedbacks = {};

const timesheetList = document.getElementById('timesheet-list');
const collaboratorView = document.getElementById('collaborator-view');
const feedbackMessage = document.getElementById('feedback-message');
const correctionInput = document.getElementById('correction-input');
const resubmitBtn = document.getElementById('resubmit-btn');

function renderTimesheets() {
    timesheetList.innerHTML = '';
    timesheets.forEach(timesheet => {
        if (timesheet.status === 'pending') {
            const li = document.createElement('li');
            li.textContent = timesheet.name;

            const approveBtn = document.createElement('button');
            approveBtn.textContent = 'Aprovar';
            approveBtn.className = 'approve';
            approveBtn.onclick = () => approveTimesheet(timesheet.id);

            const rejectBtn = document.createElement('button');
            rejectBtn.textContent = 'Rejeitar';
            rejectBtn.className = 'reject';
            rejectBtn.onclick = () => rejectTimesheet(timesheet.id);

            li.appendChild(approveBtn);
            li.appendChild(rejectBtn);
            timesheetList.appendChild(li);
        }
    });
}

function approveTimesheet(id) {
    const timesheet = timesheets.find(t => t.id === id);
    if (timesheet) {
        timesheet.status = 'approved';
        alert(`${timesheet.name} foi aprovado.`);
        renderTimesheets();
    }
}

function rejectTimesheet(id) {
    const feedback = prompt('Por favor, insira o motivo da rejeição:');
    if (feedback) {
        const timesheet = timesheets.find(t => t.id === id);
        if (timesheet) {
            timesheet.status = 'rejected';
            feedbacks[id] = feedback;
            alert(`${timesheet.name} foi rejeitado.`);
            renderTimesheets();
            showCollaboratorView(id);
        }
    } else {
        alert('O feedback é obrigatório para rejeitar um timesheet.');
    }
}

function showCollaboratorView(id) {
    collaboratorView.style.display = 'block';
    feedbackMessage.textContent = `Feedback: ${feedbacks[id]}`;
    resubmitBtn.onclick = () => resubmitTimesheet(id);
}

function resubmitTimesheet(id) {
    const timesheet = timesheets.find(t => t.id === id);
    if (timesheet) {
        const corrections = correctionInput.value.trim();
        if (corrections) {
            timesheet.status = 'pending';
            alert(`${timesheet.name} foi reenviado com as correções.`);
            collaboratorView.style.display = 'none';
            correctionInput.value = '';
            renderTimesheets();
        } else {
            alert('Por favor, insira as correções antes de reenviar.');
        }
    }
}

renderTimesheets();