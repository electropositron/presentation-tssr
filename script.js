const machines = [
  { id: 'wan', label: 'WAN GATEWAY', type: 'network', proxmoxId: '', proxmoxGuiName: '', machineName: '', proxmoxType: '', os: '', mainFunction: '', networkCard: '', ipCidr: '', disks: [], ramTotal: '', ramUsedPct: '', status: '', description: '', x: 900, y: 0 },
  { id: 'hypervisor', label: 'HYPERVISEUR - PROXMOX', type: 'infra', proxmoxId: '', proxmoxGuiName: '', machineName: '', proxmoxType: '', os: '', mainFunction: '', networkCard: '', ipCidr: '', disks: [], ramTotal: '', ramUsedPct: '', status: '', description: '', x: 900, y: 160 },
  { id: 'firewall', label: 'FIREWALL-PFSENSE', type: 'network', icon: 'firewall.png', proxmoxId: '514', proxmoxGuiName: 'G3-ECOTECH-FIREWALL', machineName: 'pfSense', proxmoxType: 'VM', os: 'Pfsense 2.7.2', mainFunction: 'Pare-feu', networkCard: ['VMBR3', 'VMBR2'], ipCidr: ['192.168.1.1/24', '192.168.100.26/24'], disks: [ { name: 'root', total: 32, free: '25 (78%)', freePct: 78 } ], ramTotal: '4', ramUsedPct: '40%', status: 'En ligne', description: 'Pare-feu permettant l’accès et la segmentation des réseaux.', x: 570, y: 320 },
  { id: 'router', label: 'ROUTEUR - VYOS', type: 'network', icon: 'routeur.png', proxmoxId: '513', proxmoxGuiName: 'G3-ECOTECH-ROUTER', machineName: 'vyos', proxmoxType: 'VM', os: 'Vyos 2026.03', mainFunction: 'Routeur', networkCard: ['VMBR3'], ipCidr: ['192.168.1.2/24', '192.168.110.1/24', '192.168.120.1/24', '192.168.200.1/24'], disks: [ { name: 'root', total: 4, free: '2,8 (80%)', freePct: 80 } ], ramTotal: '1', ramUsedPct: '75%', status: 'En ligne', description: 'Routeur VyOS entre les réseaux segmentés.', x: 900, y: 320 },
  { id: 'ecotech-ad-01', label: 'ECOTECH-AD-01', type: 'infra', icon: 'azure-active-directory.svg', proxmoxId: '504', proxmoxGuiName: 'G3-ECOTECH-AD-01', machineName: 'ECOTECH-AD01@ecotechsolution.local', proxmoxType: 'VM', os: 'Windows server 2022', mainFunction: 'Active Directory Domain Server', networkCard: 'VMBR3', ipCidr: '192.168.110.10/24', disks: [ { name: 'disk0', total: 60, free: '40 (70%)', freePct: 70 } ], ramTotal: '6', ramUsedPct: '30%', status: 'En ligne', description: 'Contrôleur de domaine Active Directory.', x: 260, y: 520 },
  { id: 'ecotech-ad-02', label: 'ECOTECH-AD-02', type: 'infra', icon: 'azure-active-directory.svg', proxmoxId: '507', proxmoxGuiName: 'G3-ECOTECH-AD-02', machineName: 'ECOTECH-AD02@ecotechsolution.local', proxmoxType: 'VM', os: 'Windows server 2022', mainFunction: 'Active Directory Domain Server', networkCard: 'VMBR3', ipCidr: '192.168.110.15/24', disks: [ { name: 'disk0', total: 50, free: '20 (40%)', freePct: 40 } ], ramTotal: '4', ramUsedPct: '60%', status: 'En ligne', description: 'Second contrôleur de domaine pour haute disponibilité.', x: 580, y: 520 },
  { id: 'win-admin-01', label: 'WIN-ADMIN-01', type: 'app', icon: 'administrateur.png', proxmoxId: '508', proxmoxGuiName: 'G3-WIN-ADMIN-01', machineName: 'WIN-ADMIN-01', proxmoxType: 'VM', os: 'Windows 11 Pro', mainFunction: 'Client d’administration', networkCard: 'VMBR3', ipCidr: '192.168.120.12/24', disks: [ { name: 'disk0', total: 60, free: '40 (70%)', freePct: 70 } ], ramTotal: '6', ramUsedPct: '85%', status: 'En ligne', description: 'Poste d’administration Windows.', x: 900, y: 520 },
  { id: 'win-client-01', label: 'WIN-CLIENT-01', type: 'app', icon: 'client.png', proxmoxId: '518', proxmoxGuiName: 'G3-WIN-SERVER-01', machineName: 'ECOTECH-SRV-01@ecotechsolution.local', proxmoxType: 'VM', os: 'Windows Server 2022', mainFunction: 'Serveur de mises à jour', networkCard: 'VMBR3', ipCidr: '192.168.110.30/24', disks: [ { name: 'disk0', total: 40, free: '0 (0%)', freePct: 0 } ], ramTotal: '2', ramUsedPct: '60%', status: 'En ligne', description: 'Serveur Windows pour services et mises à jour.', x: 260, y: 740 },
  { id: 'dmz', label: 'DMZ', type: 'infra', icon: 'webserveur.png', proxmoxId: '521', proxmoxGuiName: 'G3-DMZ', machineName: 'server-web', proxmoxType: 'VM', os: 'Debian 13', mainFunction: 'Client d’Audit', networkCard: 'VMBR3', ipCidr: '192.168.200.10/24', disks: [ { name: 'disk0', total: 40, free: '35 (85%)', freePct: 85 } ], ramTotal: '3', ramUsedPct: '90%', status: 'En ligne', description: 'Machine isolée en DMZ pour audits et tests.', x: 580, y: 740 },
  { id: 'kali', label: 'KALI', type: 'app', icon: 'cyber.png', proxmoxId: '522', proxmoxGuiName: 'G3-KALI', machineName: 'kali', proxmoxType: 'VM', os: 'Kali Linux 2026.01', mainFunction: 'Client d’Audit', networkCard: 'VMBR3', ipCidr: '192.168.120.70/24', disks: [ { name: 'disk0', total: 40, free: '30 (75%)', freePct: 75 } ], ramTotal: '6', ramUsedPct: '7%', status: 'En ligne', description: 'Station d’audit et de tests de sécurité.', x: 900, y: 740 },
  { id: 'ubuntu-server-01', label: 'UBUNTU-SERVER-01', type: 'app', icon: 'mail.webp', proxmoxId: '517', proxmoxGuiName: 'G3-ECOTECH-UBUNTU-01', machineName: 'ecotech-graylog.ecotechsolution.local', proxmoxType: 'VM', os: 'Ubuntu 26.04 LTS', mainFunction: 'Serveur Applicatif', networkCard: 'VMBR3', ipCidr: '192.168.110.60/24', disks: [ { name: 'data', total: 35, free: '22 (38%)', freePct: 38 } ], ramTotal: '8', ramUsedPct: '80%', status: 'En ligne', description: 'Serveur applicatif Ubuntu pour services métier.', x: 260, y: 960 },
  { id: 'debian-server-01', label: 'DEBIAN-SERVER-01', type: 'app', icon: 'supervision.png', proxmoxId: '510', proxmoxGuiName: 'G3-ECOTECH-DEBIAN-01', machineName: 'ecotech-debian-01.ecotechsolution.local', proxmoxType: 'VM', os: 'Debian 13', mainFunction: 'Serveur applicatif', networkCard: 'VMBR3', ipCidr: '192.168.110.50/24', disks: [ { name: 'data', total: 60, free: '50 (84%)', freePct: 84 } ], ramTotal: '6', ramUsedPct: '25%', status: 'En ligne', description: 'Serveur Debian pour applications internes.', x: 580, y: 960 },
  { id: 'debian-server-02', label: 'DEBIAN-SERVER-02', type: 'app', icon: 'glpi.png', proxmoxId: '512', proxmoxGuiName: 'G3-ECOTECH-DEBIAN-02', machineName: 'debian-admin-02.ecotechsolution.local', proxmoxType: 'VM', os: 'Debian 13', mainFunction: 'Serveur Applicatif', networkCard: 'VMBR3', ipCidr: '192.168.110.45/24', disks: [ { name: 'data', total: 32, free: '24 (70%)', freePct: 70 } ], ramTotal: '2', ramUsedPct: '85%', status: 'En ligne', description: 'Deuxième serveur Debian pour charges applicatives.', x: 900, y: 960 }
];

const imageFiles = [
  '504-01.png', '504-02.png',
  '507-01.png', '507-02.png',
  '508-01.png', '508-02.png', '508-03.png',
  '518-01.png', '518-02.png',
  '510-01.png', '510-02.png',
  '512-01.png', '512-02.png',
  '517-01.png', '517-02.png',
  '521-01.png', '521-02.png',
  '513-01.png', '513-02.png',
  '514-01.png', '514-02.png',
  '522-01.png', '522-02.png'
];

const imageMap = imageFiles.reduce((map, fileName) => {
  const key = fileName.slice(0, 3);
  if (!map[key]) map[key] = [];
  map[key].push(fileName);
  return map;
}, {});

// Description map (surcharge des descriptions dans le popup par Proxmox ID)
const descriptionsMap = {
  '504': `Notre contrôleur de domaine centralise la gestion des utilisateurs, des accès\n et des services afin d’assurer la sécurité et le bon fonctionnement du réseau.`,
  '506': `Sur cette VM, nous avons installé trois services principaux : l’audit de sécurité du serveur web avec Nikto, la supervision des journaux système via Graylog et la communication VoIP entre clients grâce à Zoiper.`,
  '507': `La VM 507 est la replique contrôleur de domaine principal. Grâce à la réplication Active Directory, il récupère toutes les configurations ainsi que les stratégies de groupe definies sur le contrôleur de domaine principal.\nNous avons attribué les rôles FSMO sur contrôleur de domaine 2. Il est donc devenu maître d'opérations et peut gérer les fonctions critiques du domaine.`,
  '508': `Sur la VM d’administration 508-G3-WIN-ADMIN-01, nous avons installé plusieurs outils essentiels : Sysinternals pour l’audit et le diagnostic système Windows, Thunderbird pour l’accès aux mails via le serveur de messagerie iRedMail, ainsi que les outils RSAT pour administrer l’Active Directory et gérer les utilisateurs du domaine. La machine permet également l’accès aux dossiers partagés et aux lecteurs réseau mappés depuis le serveur DC1.`,
  '510': `Sur notre VM 510, nous avons installé l’IDS Snort afin de détecter les attaques ciblant notre réseau. Nous avons également mis en place Zabbix pour assurer la supervision et le monitoring en temps réel de notre infrastructure.`,
  '512': `Sur la VM 512, nous avons installé GLPI et intégré les utilisateurs de l’Active Directory via LDAP. Cette solution nous permet de centraliser la gestion des utilisateurs ainsi que le suivi et le traitement des tickets d’assistance.`,
  '513': `La VM 513 represente le routeur VyOS de notre infrastructure, il est connecté à pfSense, qui gère l’accès au WAN. VyOS permet de faire le routage interne et de segmenter le réseau. Nous avons mis en place une DMZ pour isoler les serveurs, notamment le site intranet et le site web public. Des règles de sécurité limitent les accès uniquement aux flux nécessaires.\n\nL’objectif, c’est de séparer les zones du réseau et de renforcer la sécurité tout en gardant les services accessibles.`,
  '514': `Le pare-feu pfSense, relié à VyOS, assure la sécurité du réseau et l’accès à Internet grâce aux règles de NAT mises en place. Le protocole OSPF a également été configuré afin de faciliter le routage dynamique entre pfSense et VyOS.`,
  '517': `Sur la VM 517, nous avons installé iRedMail pour assurer la gestion des e-mails des Utilisateur de EcoTechSolutions, ainsi que Redmine dans le cadre de la collaboration et du suivi des projets avec la société BiLLU.`,
  '518': `Le rôle WSUS a été installé sur la VM 518 afin de centraliser la gestion des mises à jour Windows. Le serveur est configuré et synchronisé avec Microsoft, avec plusieurs mises à jour en attente d’approbation. Aucun poste client n’est encore connecté, la prochaine étape consiste à les configurer pour recevoir les mises à jour via WSUS.`,
  '520': `Sur la VM 520, nous avons installé le serveur de téléphonie FreePBX et intégré les utilisateurs du contrôleur de domaine afin de permettre la mise en place de la téléphonie sur IP (VoIP) au sein de l’infrastructure.`,
  '521': `Sur cette VM, placée dans la DMZ, est installé un serveur web.\nIl sert deux pages web : une accessible sur le réseau local à l’adresse intranet.ecotechsolution.local et une depuis l’extérieur à l’adresse www.ecotechsolution.local.`,
  '522': `Cette VM est dédiée aux audits de sécurité côté Red Team. On y trouve des outils permettant la reconnaissance, l’exploitation et le maintien d’accès.`
};
const relations = [
  { from: 'wan', to: 'hypervisor', label: 'VMBR 1' },
  { from: 'hypervisor', to: 'firewall', label: 'VMBR 2' },
  { from: 'firewall', to: 'router', label: 'VMBR 3' },
  { from: 'firewall', to: 'ecotech-ad-01', label: 'VMBR 3' },
  { from: 'firewall', to: 'ecotech-ad-02', label: 'VMBR 3' },
  { from: 'firewall', to: 'win-admin-01', label: 'VMBR 3' },
  { from: 'firewall', to: 'win-client-01', label: 'VMBR 3' },
  { from: 'firewall', to: 'dmz', label: 'VMBR 3' },
  { from: 'firewall', to: 'kali', label: 'VMBR 3' },
  { from: 'firewall', to: 'ubuntu-server-01', label: 'VMBR 3' },
  { from: 'firewall', to: 'debian-server-02', label: 'VMBR 3' },
  { from: 'firewall', to: 'debian-server-01', label: 'VMBR 3' }
];

const nodeLayer = document.getElementById('nodeLayer');
const edgeLayer = document.getElementById('edgeLayer');
const popup = document.getElementById('machinePopup');
const closePopup = document.getElementById('closePopup');
const popupTitle = document.getElementById('popupTitle');
const popupId = document.getElementById('popupId');
const popupProxmoxName = document.getElementById('popupProxmoxName');
const popupMachineName = document.getElementById('popupMachineName');
const popupProxmoxType = document.getElementById('popupProxmoxType');
const popupOs = document.getElementById('popupOs');
const popupMainFunction = document.getElementById('popupMainFunction');
const popupNetwork = document.getElementById('popupNetwork');
const popupIpCidr = document.getElementById('popupIpCidr');
const popupDiskList = document.getElementById('popupDiskList');
const popupRamTotal = document.getElementById('popupRamTotal');
const popupRamUsed = document.getElementById('popupRamUsed');
const popupStatus = document.getElementById('popupStatus');
const popupDescription = document.getElementById('popupDescription');
const popupImages = document.getElementById('popupImages');
const imageFullscreenOverlay = document.getElementById('imageFullscreenOverlay');
const fullscreenImage = document.getElementById('fullscreenImage');
const closeFullscreen = document.getElementById('closeImageFullscreen');

function createNode(machine) {
  const node = document.createElement('button');
  node.type = 'button';
  node.className = `node tag-${machine.type} node-${machine.id}`;
  node.style.left = `${machine.x}px`;
  node.style.top = `${machine.y}px`;
  const osLabel = machine.os ? machine.os.replace(/\s*\(.+\)/, '') : '';
  const iconClass = machine.icon && ['debian-server-02', 'router', 'win-client-01'].includes(machine.id)
    ? 'node-icon inverted'
    : 'node-icon';
  const iconHtml = machine.icon ? `<img class="${iconClass}" src="${machine.icon}" alt="${machine.label} logo">` : '';
  const typeTag = machine.proxmoxType || machine.type ? `<span class="node-tag type">${machine.proxmoxType || machine.type}</span>` : '';
  const osTag = osLabel ? `<span class="node-tag os">${osLabel}</span>` : '';
  const tagsHtml = typeTag || osTag ? `<div class="node-tags">${typeTag}${osTag}</div>` : '';

  node.innerHTML = `
    <div class="node-header">
      ${iconHtml}
      <div>
        <h3 class="node-title">${machine.label}</h3>
        ${tagsHtml}
      </div>
    </div>
    <p class="node-meta">${machine.mainFunction || machine.type.toUpperCase()}</p>
  `;
  if (machine.id !== 'wan' && machine.id !== 'hypervisor') {
    node.addEventListener('click', () => openPopup(machine));
    node.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openPopup(machine);
      }
    });
  }
  nodeLayer.appendChild(node);
}

function createSvgDefinitions() {
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  const marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
  marker.setAttribute('id', 'arrow');
  marker.setAttribute('markerWidth', '10');
  marker.setAttribute('markerHeight', '10');
  marker.setAttribute('refX', '8');
  marker.setAttribute('refY', '5');
  marker.setAttribute('orient', 'auto');
  marker.setAttribute('markerUnits', 'strokeWidth');

  const arrowPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  arrowPath.setAttribute('d', 'M 0 0 L 10 5 L 0 10 z');
  arrowPath.setAttribute('fill', 'rgba(56, 189, 248, 0.8)');
  marker.appendChild(arrowPath);
  defs.appendChild(marker);
  edgeLayer.appendChild(defs);
}

function drawEdge(relation) {
  const origin = machines.find(m => m.id === relation.from);
  const target = machines.find(m => m.id === relation.to);
  if (!origin || !target) return;

  const originX = origin.x + 80;
  const originY = origin.y + 36;
  const targetX = target.x + 80;
  const targetY = target.y + 36;

  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  const controlY = (originY + targetY) / 2;
  path.setAttribute('d', `M ${originX} ${originY} C ${originX} ${controlY} ${targetX} ${controlY} ${targetX} ${targetY}`);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'rgba(56, 189, 248, 0.55)');
  path.setAttribute('stroke-width', '2');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('marker-end', 'url(#arrow)');
  edgeLayer.appendChild(path);

  if (relation.label) {
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    const textX = (originX + targetX) / 2;
    const textY = controlY - 10;
    text.setAttribute('x', textX);
    text.setAttribute('y', textY);
    text.setAttribute('fill', '#38bdf8');
    text.setAttribute('font-size', '12');
    text.setAttribute('text-anchor', 'middle');
    text.textContent = relation.label;
    edgeLayer.appendChild(text);
  }
}

function openPopup(machine) {
  popupTitle.textContent = machine.label;
  popupId.textContent = machine.proxmoxId;
  popupProxmoxName.textContent = machine.proxmoxGuiName;
  popupMachineName.textContent = machine.machineName;
  popupProxmoxType.textContent = machine.proxmoxType;
  popupOs.textContent = machine.os;
  popupMainFunction.textContent = machine.mainFunction;
  popupNetwork.innerHTML = Array.isArray(machine.networkCard)
    ? machine.networkCard.join('<br>')
    : machine.networkCard || 'N/A';
  popupIpCidr.innerHTML = Array.isArray(machine.ipCidr)
    ? machine.ipCidr.join('<br>')
    : machine.ipCidr || 'N/A';
  popupDiskList.innerHTML = Array.isArray(machine.disks) && machine.disks.length > 0
    ? machine.disks.map(disk => `${disk.name}: ${disk.total} Go total, ${disk.free} Go libres`).join('<br>')
    : 'N/A';
  popupRamTotal.textContent = machine.ramTotal ? `${machine.ramTotal} Go` : 'N/A';
  popupRamUsed.textContent = machine.ramUsedPct || 'N/A';
  popupStatus.textContent = machine.status || 'N/A';
  // utilise la description fournie dans descriptionsMap si disponible
  const descText = descriptionsMap[machine.proxmoxId] || machine.description || '';
  popupDescription.innerHTML = descText.replace(/\n/g, '<br>');

  popupImages.innerHTML = '';
  const files = imageMap[machine.proxmoxId];
  if (files && files.length > 0) {
    files.forEach(fileName => {
      const thumb = document.createElement('img');
      thumb.src = fileName;
      thumb.alt = `${machine.label} image ${fileName}`;
      thumb.className = 'popup-thumb';
      thumb.width = 500;
      thumb.addEventListener('click', () => openFullscreenImage(fileName, `${machine.label} image`));
      popupImages.appendChild(thumb);
    });
  } else {
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'popup-no-images';
    emptyMessage.textContent = 'Aucune image disponible pour cette machine.';
    popupImages.appendChild(emptyMessage);
  }

  popup.classList.remove('hidden');
}

function openFullscreenImage(src, alt) {
  fullscreenImage.src = src;
  fullscreenImage.alt = alt;
  imageFullscreenOverlay.classList.remove('hidden');
}

function closePopupOverlay() {
  popup.classList.add('hidden');
}

closePopup.addEventListener('click', closePopupOverlay);
popup.addEventListener('click', event => {
  if (event.target === popup) closePopupOverlay();
});

closeFullscreen.addEventListener('click', () => imageFullscreenOverlay.classList.add('hidden'));
imageFullscreenOverlay.addEventListener('click', event => {
  if (event.target === imageFullscreenOverlay) {
    imageFullscreenOverlay.classList.add('hidden');
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !popup.classList.contains('hidden')) {
    closePopupOverlay();
  }
});

createSvgDefinitions();
machines.forEach(createNode);
relations.forEach(drawEdge); // connexions affichées entre les machines
