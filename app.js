const form = document.getElementById('snippet-form');
const outputSection = document.getElementById('output-section');
const output = document.getElementById('output');
const copyBtn = document.getElementById('copy-btn');

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttr(text) {
  return escapeHtml(text).replace(/'/g, '&#39;');
}

function buildTeamList(members) {
  const items = members.map((name) => name.trim()).filter(Boolean);
  const listItems = items.length
    ? items.map((name) => `    <li>${escapeHtml(name)}</li>`).join('\n')
    : '    <li></li>';

  return `<ul> \n${listItems}\n    </ul>`;
}

function generateSnippet(data) {
  const title = data.project_title || 'Individual Project Template';
  const description = data.project_description || 'This is the template for new projects.';
  const background = escapeHtml(data.background || '').trim();
  const objective = escapeHtml(data.objective || '').trim();
  const status = escapeHtml(data.project_status || 'Active');
  const projectType = escapeHtml(data.project_type || 'Teaching/Learning');
  const timelineStart = escapeHtml(data.timeline_start || 'DATE 1');
  const timelineEnd = escapeHtml(data.timeline_end || 'DATE 2');
  const docUrl = escapeAttr(data.documentation_url || '');

  return `<header class="project-header"> 
    <div class="featured-region__gradient"></div> 
    <div class="featured-content"> 
    <h1 class="featured-content__title">${title}</h1>
    <div class="featured-content__description">${escapeHtml(description)}</div> 
    <!-- 
    <div class="featured-content__link">Read More <span class="icon-angle-right" aria-hidden="true"></span></div> 
    --> 
    
    </div> 
    [the_post_thumbnail size=full] 
    
    </header>[column size=8] 
    <h2>Background</h2> 
    ${background}
    <h2>Objective</h2> 
    ${objective}
    [/column] 
    [column size=4] 
    <div class="sidebar_blue"> 
    <h3>Details</h3> 
    <strong>Project status: ${status}</strong> 
    Type of project: ${projectType} 
    Timeline: ${timelineStart} - ${timelineEnd}
    <a href="${docUrl}" >Documentation</a> 
    
    </div> 
    <h3>The Team</h3> 
    <strong>Principal Investigator(s)</strong> 
    ${buildTeamList(data.principal_investigators)}
    <strong>Student Team</strong> 
    ${buildTeamList(data.student_team)}
    <strong>Staff</strong> 
    ${buildTeamList(data.staff)} 
    `;
}

function createTeamItem(value = '') {
  const row = document.createElement('div');
  row.className = 'team-item';

  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = 'Name';
  input.value = value;

  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'btn btn-remove';
  removeBtn.textContent = 'Remove';
  removeBtn.addEventListener('click', () => {
    const list = row.parentElement;
    row.remove();
    if (!list.children.length) {
      list.appendChild(createTeamItem());
    }
  });

  row.appendChild(input);
  row.appendChild(removeBtn);
  return row;
}

function initTeamList(listEl) {
  listEl.innerHTML = '';
  listEl.appendChild(createTeamItem());
}

function getTeamMembers(group) {
  return [...group.querySelectorAll('.team-item input')].map((input) => input.value);
}

function collectFormData() {
  return {
    project_title: form.project_title.value,
    project_description: form.project_description.value,
    background: form.background.value,
    objective: form.objective.value,
    project_status: form.project_status.value,
    project_type: form.project_type.value,
    timeline_start: form.timeline_start.value,
    timeline_end: form.timeline_end.value,
    documentation_url: form.documentation_url.value,
    principal_investigators: getTeamMembers(document.querySelector('[data-team="principal_investigators"]')),
    student_team: getTeamMembers(document.querySelector('[data-team="student_team"]')),
    staff: getTeamMembers(document.querySelector('[data-team="staff"]')),
  };
}

document.querySelectorAll('.team-group').forEach((group) => {
  const listEl = group.querySelector('.team-list');
  initTeamList(listEl);

  group.querySelector('.add-member').addEventListener('click', () => {
    listEl.appendChild(createTeamItem());
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const snippet = generateSnippet(collectFormData());
  output.value = snippet;
  outputSection.hidden = false;
  outputSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

form.addEventListener('reset', () => {
  setTimeout(() => {
    document.querySelectorAll('.team-group').forEach((group) => {
      initTeamList(group.querySelector('.team-list'));
    });
    output.value = '';
    outputSection.hidden = true;
  }, 0);
});

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    const original = copyBtn.textContent;
    copyBtn.textContent = 'Copied!';
    setTimeout(() => {
      copyBtn.textContent = original;
    }, 2000);
  } catch {
    output.select();
    document.execCommand('copy');
    copyBtn.textContent = 'Copied!';
    setTimeout(() => {
      copyBtn.textContent = 'Copy to clipboard';
    }, 2000);
  }
});
