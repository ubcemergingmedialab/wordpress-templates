const form = document.getElementById('snippet-form');
const outputSection = document.getElementById('output-section');
const output = document.getElementById('output');
const copyBtn = document.getElementById('copy-btn');
const copyCssBtn = document.getElementById('copy-css-btn');

// Keep in sync with project_page.css
const PROJECT_PAGE_CSS = `.project-header { 
    max-height: 400px; 
    width: 100%; 
    height: 50vw; 
    background-position: center center; 
    background-repeat: no-repeat; 
    overflow:hidden; 
    position: relative; 
    } 
    .project-header img { 
    width: 100%; 
    height: auto; 
    position: absolute; 
    z-index: 1; 
    bottom: 0; 
    left: 0; 
    width: 100%; 
    } 
    .page-title { 
    display: none; 
    } 
     
    .entry-content > h1 { 
    display: none; 
    } 
     
    header .featured-region__gradient { 
    background-image: linear-gradient(transparent 50%,rgba(0,33,69,.8) 80%); 
    bottom: -1px; 
    left: 0; 
    height: 100%; 
    width: 100%; 
    } 
     
    header .featured-region__gradient::before { 
    opacity: 1.0; 
    filter: alpha(opacity=0); 
    content: ""; 
    position: absolute; 
    top: 0; 
    left: 0; 
    height: 100%; 
    width: 100%; 
    background-image: linear-gradient(transparent 40%,rgba(0,33,69,.8) 70%); 
    transition: opacity .7s; 
    z-index: 20; 
    } 
     
    .featured-content { 
    width: 100%; 
    position: absolute; 
    z-index: 30; 
    left: 0; 
    bottom: 0; 
    color: white; 
    padding: 20px 20px 20px 20px; 
    } 
    .featured-content h1, 
    .featured-content h2, 
    .featured-content h3, 
    .featured-content h4, 
    .featured-content h5 { 
    color: white; 
    margin-bottom: 20px; 
    font-size: 300%; 
    line-height: 50px; 
    } 
     
    .sidebar_blue { 
    background-color: rgba(0,33,69,1.0); 
    color: white; 
    padding: 10px 10px; 
    } 
     
    .sidebar_blue h1, 
    .sidebar_blue h2, 
    .sidebar_blue h3, 
    .sidebar_blue h4, 
    .sidebar_blue h5 { 
    color: white; 
    margin-top: 0; 
    padding-top: 0; 
    } 
     
    .sidebar_blue a { 
    color: white; 
    } 
     
    .sidebar_blue a:active, 
    .sidebar_blue a:focus, 
    .sidebar_blue a:hover { 
    color: white; 
    text-decoration: underline; 
    } 
     
    .project-gallery img { 
    box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24); 
    } 
    .project-gallery br { 
    display: none; 
    } 
     
    @media screen and (max-width: 700px) { 
    .featured-content h1, 
    .featured-content h2, 
    .featured-content h3, 
    .featured-content h4, 
    .featured-content h5 { 
    margin-bottom: 10px; 
    font-size: 200%; 
    line-height: 40px; 
    } 
    } `;

async function copyTextToClipboard(text, button, copiedLabel = 'Copied!') {
  const original = button.textContent;

  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'absolute';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }

  button.textContent = copiedLabel;
  setTimeout(() => {
    button.textContent = original;
  }, 2000);
}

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

function buildListItems(items) {
  const filtered = items.map((item) => item.trim()).filter(Boolean);
  return filtered.map((item) => `    <li>${escapeHtml(item)}</li>`).join('\n');
}

function buildTeamList(members) {
  const items = buildListItems(members);
  const listItems = items || '    <li></li>';

  return `<ul> \n${listItems}\n    </ul>`;
}

function buildExternalLink(url, label) {
  if (!url.trim()) {
    return '';
  }

  return `<a href="${escapeAttr(url)}" target="_blank" rel="noopener">${label}</a> \n    `;
}

function buildFormatSection(format) {
  if (!format) {
    return '';
  }

  return `    <h2>Format</h2> \n    ${format}\n`;
}

function buildFeaturesSection(features) {
  const items = buildListItems(features);
  if (!items) {
    return '';
  }

  return `    <h2>Features</h2> \n    <ul> \n${items}\n    </ul>`;
}

function generateSnippet(data) {
  const title = data.project_title || 'Individual Project Template';
  const description = data.project_description || 'This is the template for new projects.';
  const background = escapeHtml(data.background || '').trim();
  const objective = escapeHtml(data.objective || '').trim();
  const format = escapeHtml(data.format || '').trim();
  const status = escapeHtml(data.project_status || 'Active');
  const projectType = escapeHtml(data.project_type || 'Teaching/Learning');
  const platform = escapeHtml(data.platform || '').trim();
  const timelineStart = escapeHtml(data.timeline_start || 'DATE 1');
  const timelineEnd = escapeHtml(data.timeline_end || 'DATE 2');
  const githubLink = buildExternalLink(data.github_url || '', 'Source code on GitHub');
  const documentationLink = buildExternalLink(data.documentation_url || '', 'Documentation');
  const linksBlock = [githubLink, documentationLink].filter(Boolean).join('');
  const formatSection = buildFormatSection(format);
  const featuresSection = buildFeaturesSection(data.features);
  const hasFeatures = Boolean(featuresSection);
  const platformLine = platform ? `    Platform: ${platform} \n` : '';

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
${formatSection}${hasFeatures ? `${featuresSection}[/column]` : '[/column]'} 
    [column size=4] 
    <div class="sidebar_blue"> 
    <h3>Details</h3> 
    <strong>Project status: ${status}</strong> 
    Type of project: ${projectType} 
${platformLine}    Timeline: ${timelineStart} - ${timelineEnd} 
    
    ${linksBlock}</div> 
    <h3>The Team</h3> 
    <strong>Principal Investigator(s)</strong> 
    ${buildTeamList(data.principal_investigators)}
    <strong>Student Team</strong> 
    ${buildTeamList(data.students)}
    <strong>Staff</strong> 
    ${buildTeamList(data.staff)}
    [/column] 
    [column size=12] [/column] `;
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
    format: form.format.value,
    project_status: form.project_status.value,
    project_type: form.project_type.value,
    platform: form.platform.value,
    timeline_start: form.timeline_start.value,
    timeline_end: form.timeline_end.value,
    github_url: form.github_url.value,
    documentation_url: form.documentation_url.value,
    features: getTeamMembers(document.querySelector('[data-team="features"]')),
    principal_investigators: getTeamMembers(document.querySelector('[data-team="principal_investigators"]')),
    students: getTeamMembers(document.querySelector('[data-team="students"]')),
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

copyBtn.addEventListener('click', () => {
  copyTextToClipboard(output.value, copyBtn);
});

copyCssBtn.addEventListener('click', () => {
  copyTextToClipboard(PROJECT_PAGE_CSS, copyCssBtn, 'CSS copied!');
});
