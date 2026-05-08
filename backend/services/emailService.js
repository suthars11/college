import SibApiV3Sdk from 'sib-api-v3-sdk';

const defaultClient = SibApiV3Sdk.ApiClient.instance;
defaultClient.authentications['api-key'].apiKey = process.env.BREVO_API_KEY;

const api = new SibApiV3Sdk.TransactionalEmailsApi();

const SENDER = {
  name: process.env.BREVO_SENDER_NAME || 'EduManage Super Admin',
  email: process.env.BREVO_SENDER_EMAIL || 'noreply@edumanage.com',
};

const YEAR = new Date().getFullYear();
const APP_URL = process.env.CLIENT_URL;

// ─── Acceptance Email ──────────────────────────────────────────────────────────
// services/emailService.js (add these functions)

export const sendAdmissionRequestReceivedEmail = async (request) => {
  const email = new SibApiV3Sdk.SendSmtpEmail();

  email.subject = `📝 Admission Request Received — Graphura School Management`;
  email.sender = SENDER;
  email.to = [{ email: request.parent.email, name: request.parent.fullName }];

  email.htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <style>
            body{font-family:'Segoe UI',Arial,sans-serif;background:#f1f5f9;margin:0;padding:0}
            .wrap{max-width:600px;margin:40px auto;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,0.1)}
            .head{background:linear-gradient(135deg,#0f172a,#1e3a5f);padding:44px 40px;text-align:center}
            .head h1{color:#fff;margin:0;font-size:26px;font-weight:800}
            .badge{display:inline-block;background:#f59e0b;color:#fff;padding:7px 22px;border-radius:100px;font-size:12px;font-weight:700;margin-top:18px}
            .body{padding:40px}
            .txt{font-size:14px;color:#475569;line-height:1.8;margin-bottom:20px}
            .info-box{background:#f8fafc;border-radius:12px;padding:20px;margin:20px 0}
            .foot{background:#f8fafc;padding:22px 40px;text-align:center;border-top:1px solid #e2e8f0;font-size:12px;color:#94a3b8}
        </style>
    </head>
    <body>
        <div class="wrap">
            <div class="head">
                <h1>🎓 Graphura</h1>
                <div class="badge">APPLICATION RECEIVED</div>
            </div>
            <div class="body">
                <div class="hi">Dear ${request.parent.fullName},</div>
                <div class="txt">
                    Thank you for submitting the admission application for your ward at 
                    <strong>${request.organizationName} - ${request.branchName}</strong>.
                </div>
                <div class="info-box">
                    <p><strong>Application ID:</strong> ${request.applicationId}</p>
                    <p><strong>Number of Students:</strong> ${request.students.length}</p>
                    <p><strong>Submitted Date:</strong> ${new Date(request.createdAt).toLocaleDateString()}</p>
                </div>
                <div class="txt">
                    Our team will review your application and get back to you within 5-7 business days.
                    You will receive another email once your application is processed.
                </div>
            </div>
            <div class="foot">
                <strong>Graphura Team</strong> · support@graphura.com<br>
                © ${new Date().getFullYear()} Graphura. All rights reserved.
            </div>
        </div>
    </body>
    </html>`;

  return api.sendTransacEmail(email);
};

export const sendApprovalEmailWithCredentials = async (request, credentials) => {
  const email = new SibApiV3Sdk.SendSmtpEmail();

  email.subject = `🎉 Admission Approved — Welcome to ${request.organizationName}`;
  email.sender = SENDER;
  email.to = [{ email: request.parent.email, name: request.parent.fullName }];

  // Build students credentials HTML
  let studentsHtml = '';
  credentials.students.forEach((student, index) => {
    studentsHtml += `
            <div class="cred-box" style="margin-top: 20px;">
                <h3>📚 Student ${index + 1}: ${student.name}</h3>
                <div class="row"><span class="lbl">Login ID</span><span class="val">${student.loginId}</span></div>
                <div class="row"><span class="lbl">Password</span><span class="val">${student.password}</span></div>
            </div>
        `;
  });

  email.htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <style>
            body{font-family:'Segoe UI',Arial,sans-serif;background:#f1f5f9;margin:0;padding:0}
            .wrap{max-width:600px;margin:40px auto;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,0.1)}
            .head{background:linear-gradient(135deg,#0f172a,#1e3a5f);padding:44px 40px;text-align:center}
            .head h1{color:#fff;margin:0;font-size:26px;font-weight:800}
            .approved{display:inline-block;background:#22c55e;color:#fff;padding:7px 22px;border-radius:100px;font-size:12px;font-weight:700;margin-top:18px}
            .body{padding:40px}
            .hi{font-size:17px;font-weight:700;color:#0f172a;margin-bottom:12px}
            .txt{font-size:14px;color:#475569;line-height:1.8;margin-bottom:24px}
            .cred-box{background:#f8fafc;border:2px solid #e2e8f0;border-radius:14px;padding:28px;margin:28px 0}
            .cred-box h3{margin:0 0 20px;font-size:15px;color:#0f172a;font-weight:700}
            .row{display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-bottom:1px solid #f1f5f9}
            .row:last-child{border:none}
            .lbl{font-size:12px;color:#94a3b8;font-weight:600;text-transform:uppercase;letter-spacing:.5px}
            .val{font-size:14px;color:#0f172a;font-weight:700;font-family:'Courier New',monospace;background:#fff;padding:6px 14px;border-radius:8px;border:1px solid #e2e8f0}
            .warn{background:#fef3c7;border-left:4px solid #f59e0b;padding:14px 18px;border-radius:8px;font-size:13px;color:#92400e;margin-bottom:24px}
            .btn{display:block;text-align:center;background:linear-gradient(135deg,#3b82f6,#1d4ed8);color:#fff;text-decoration:none;padding:15px 32px;border-radius:12px;font-size:15px;font-weight:700;margin:28px 0}
            .foot{background:#f8fafc;padding:22px 40px;text-align:center;border-top:1px solid #e2e8f0;font-size:12px;color:#94a3b8}
        </style>
    </head>
    <body>
        <div class="wrap">
            <div class="head">
                <h1>🎓 Graphura</h1>
                <p>School Management Platform</p>
                <div class="approved">✓ ADMISSION APPROVED</div>
            </div>
            <div class="body">
                <div class="hi">Dear ${request.parent.fullName},</div>
                <div class="txt">
                    We are pleased to inform you that the admission application for your ward at 
                    <strong>${request.organizationName} - ${request.branchName}</strong> has been <strong style="color:#22c55e">APPROVED</strong>!
                </div>

                <div class="cred-box">
                    <h3>👨‍👩‍👧 Parent Login Credentials</h3>
                    <div class="row"><span class="lbl">Login ID</span><span class="val">${credentials.parent.loginId}</span></div>
                    <div class="row"><span class="lbl">Password</span><span class="val">${credentials.parent.password}</span></div>
                </div>

                ${studentsHtml}

                <div class="warn">
                    ⚠️ <strong>Security Notice:</strong> Please change your password immediately after your first login. Never share your credentials with anyone.
                </div>

                <a href="${process.env.APP_URL || 'http://localhost:5173'}/login" class="btn">
                    Login to Your Dashboard →
                </a>

                <div class="txt" style="font-size:13px;color:#94a3b8">
                    Need help? Contact us at support@graphura.com anytime.
                </div>
            </div>
            <div class="foot">
                <strong>Graphura Team</strong> · support@graphura.com<br>
                © ${new Date().getFullYear()} Graphura. All rights reserved.
            </div>
        </div>
    </body>
    </html>`;

  return api.sendTransacEmail(email);
};
export const sendAcceptanceEmail = async (request, loginId, password) => {
  const email = new SibApiV3Sdk.SendSmtpEmail();

  email.subject = `🎉 Your School Registration is Approved — EduManage`;
  email.sender = SENDER;
  email.to = [{ email: request.officialEmail, name: request.principalName || request.schoolName }];

  email.htmlContent = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <style>
      body{font-family:'Segoe UI',Arial,sans-serif;background:#f1f5f9;margin:0;padding:0}
      .wrap{max-width:600px;margin:40px auto;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,0.1)}
      .head{background:linear-gradient(135deg,#0f172a,#1e3a5f);padding:44px 40px;text-align:center}
      .head h1{color:#fff;margin:0;font-size:26px;font-weight:800;letter-spacing:-0.5px}
      .head p{color:#94a3b8;margin:6px 0 0;font-size:14px}
      .approved{display:inline-block;background:#22c55e;color:#fff;padding:7px 22px;border-radius:100px;font-size:12px;font-weight:700;letter-spacing:1px;margin-top:18px}
      .body{padding:40px}
      .hi{font-size:17px;font-weight:700;color:#0f172a;margin-bottom:12px}
      .txt{font-size:14px;color:#475569;line-height:1.8;margin-bottom:24px}
      .cred-box{background:#f8fafc;border:2px solid #e2e8f0;border-radius:14px;padding:28px;margin:28px 0}
      .cred-box h3{margin:0 0 20px;font-size:15px;color:#0f172a;font-weight:700}
      .row{display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-bottom:1px solid #f1f5f9}
      .row:last-child{border:none}
      .lbl{font-size:12px;color:#94a3b8;font-weight:600;text-transform:uppercase;letter-spacing:.5px}
      .val{font-size:14px;color:#0f172a;font-weight:700;font-family:'Courier New',monospace;background:#fff;padding:6px 14px;border-radius:8px;border:1px solid #e2e8f0}
      .warn{background:#fef3c7;border-left:4px solid #f59e0b;padding:14px 18px;border-radius:8px;font-size:13px;color:#92400e;margin-bottom:24px}
      .btn{display:block;text-align:center;background:linear-gradient(135deg,#3b82f6,#1d4ed8);color:#fff;text-decoration:none;padding:15px 32px;border-radius:12px;font-size:15px;font-weight:700;margin:28px 0}
      .foot{background:#f8fafc;padding:22px 40px;text-align:center;border-top:1px solid #e2e8f0;font-size:12px;color:#94a3b8}
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="head">
        <h1>🎓 EduManage</h1>
        <p>School Management Platform</p>
        <div class="approved">✓ APPLICATION APPROVED</div>
      </div>
      <div class="body">
        <div class="hi">Dear ${request.principalName || 'School Admin'},</div>
        <div class="txt">
          We're excited to inform you that your school registration application for
          <strong>${request.schoolName}</strong> has been <strong style="color:#22c55e">approved</strong>!
          You can now log in to your dedicated school dashboard.
        </div>

        <div class="cred-box">
          <h3>🔐 Your Login Credentials</h3>
          <div class="row"><span class="lbl">School Name</span><span class="val">${request.schoolName}</span></div>
          <div class="row"><span class="lbl">Login ID</span><span class="val">${loginId}</span></div>
          <div class="row"><span class="lbl">Password</span><span class="val">${password}</span></div>
        </div>

        <div class="warn">
          ⚠️ <strong>Security Notice:</strong> Please change your password immediately after your first login. Never share your credentials with anyone.
        </div>

        <a href="${process.env.APP_URL || 'http://localhost:5173'}/school/login" class="btn">
          Login to Your Dashboard →
        </a>

        <div class="txt" style="font-size:13px;color:#94a3b8">
          Need help? Contact us at support@edumanage.com anytime.
        </div>
      </div>
      <div class="foot">
        <strong>EduManage Team</strong> · support@edumanage.com<br>
        © ${new Date().getFullYear()} EduManage. All rights reserved.
      </div>
    </div>
  </body>
  </html>`;

  email.textContent = `Dear ${request.principalName || 'School Admin'},\n\nYour school "${request.schoolName}" has been approved!\n\nLogin ID: ${loginId}\nPassword: ${password}\nLogin URL: ${process.env.APP_URL || 'http://localhost:5173'}/school/login\n\nPlease change your password after first login.\n\nEduManage Team`;

  return api.sendTransacEmail(email);
};

export const sendPrincipalCredentialsEmail = async (request, loginId, password) => {
  const email = new SibApiV3Sdk.SendSmtpEmail();

  email.subject = `🎓 Your Principal Account is Ready — EduManage`;
  email.sender = SENDER;
  email.to = [{ email: request.principalEmail, name: request.principalName }];

  email.htmlContent = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <style>
      body{font-family:'Segoe UI',Arial,sans-serif;background:#f1f5f9;margin:0;padding:0}
      .wrap{max-width:600px;margin:40px auto;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,0.1)}
      .head{background:linear-gradient(135deg,#0f172a,#1e3a5f);padding:44px 40px;text-align:center}
      .head h1{color:#fff;margin:0;font-size:26px;font-weight:800;letter-spacing:-0.5px}
      .head p{color:#94a3b8;margin:6px 0 0;font-size:14px}
      .approved{display:inline-block;background:#6366f1;color:#fff;padding:7px 22px;border-radius:100px;font-size:12px;font-weight:700;letter-spacing:1px;margin-top:18px}
      .body{padding:40px}
      .hi{font-size:17px;font-weight:700;color:#0f172a;margin-bottom:12px}
      .txt{font-size:14px;color:#475569;line-height:1.8;margin-bottom:24px}
      .cred-box{background:#f8fafc;border:2px solid #e2e8f0;border-radius:14px;padding:28px;margin:28px 0}
      .cred-box h3{margin:0 0 20px;font-size:15px;color:#0f172a;font-weight:700}
      .row{display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-bottom:1px solid #f1f5f9}
      .row:last-child{border:none}
      .lbl{font-size:12px;color:#94a3b8;font-weight:600;text-transform:uppercase;letter-spacing:.5px}
      .val{font-size:14px;color:#0f172a;font-weight:700;font-family:'Courier New',monospace;background:#fff;padding:6px 14px;border-radius:8px;border:1px solid #e2e8f0}
      .warn{background:#fef3c7;border-left:4px solid #f59e0b;padding:14px 18px;border-radius:8px;font-size:13px;color:#92400e;margin-bottom:24px}
      .btn{display:block;text-align:center;background:linear-gradient(135deg,#6366f1,#4f46e5);color:#fff;text-decoration:none;padding:15px 32px;border-radius:12px;font-size:15px;font-weight:700;margin:28px 0}
      .foot{background:#f8fafc;padding:22px 40px;text-align:center;border-top:1px solid #e2e8f0;font-size:12px;color:#94a3b8}
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="head">
        <h1>🎓 EduManage</h1>
        <p>School Management Platform</p>
        <div class="approved">✓ PRINCIPAL ACCOUNT CREATED</div>
      </div>
      <div class="body">
        <div class="hi">Dear ${request.principalName},</div>
        <div class="txt">
          Your principal account for <strong>${request.schoolName}</strong> has been created.
          Use the credentials below to access your dashboard.
        </div>

        <div class="cred-box">
          <h3>🔐 Your Login Credentials</h3>
          <div class="row"><span class="lbl">School</span><span class="val">${request.schoolName}</span></div>
          <div class="row"><span class="lbl">Role</span><span class="val">Principal</span></div>
          <div class="row"><span class="lbl">Login ID</span><span class="val">${loginId}</span></div>
          <div class="row"><span class="lbl">Password</span><span class="val">${password}</span></div>
        </div>

        <div class="warn">
          ⚠️ <strong>Security Notice:</strong> Please change your password immediately after your first login. Never share your credentials with anyone.
        </div>

        <a href="${process.env.APP_URL || 'http://localhost:5173'}/login" class="btn">
          Login to Your Dashboard →
        </a>

        <div class="txt" style="font-size:13px;color:#94a3b8">
          Need help? Contact us at support@edumanage.com anytime.
        </div>
      </div>
      <div class="foot">
        <strong>EduManage Team</strong> · support@edumanage.com<br>
        © ${new Date().getFullYear()} EduManage. All rights reserved.
      </div>
    </div>
  </body>
  </html>`;

  email.textContent = `Dear ${request.principalName},\n\nYour principal account for "${request.schoolName}" is ready.\n\nLogin ID: ${loginId}\nPassword: ${password}\nLogin URL: ${process.env.APP_URL || 'http://localhost:5173'}/login\n\nPlease change your password after first login.\n\nEduManage Team`;
  console.log("Principal Email:", request.principalEmail);

  return api.sendTransacEmail(email);
};

export const sendRejectionEmail = async (request, reason) => {
  const email = new SibApiV3Sdk.SendSmtpEmail();

  email.subject = `Update on Your School Registration — EduManage`;
  email.sender = SENDER;
  email.to = [{ email: request.officialEmail, name: request.principalName || request.schoolName }];

  email.htmlContent = `
  <!DOCTYPE html>
  <html>
  <head>
    <style>
      body{font-family:'Segoe UI',Arial,sans-serif;background:#f1f5f9;margin:0;padding:0}
      .wrap{max-width:600px;margin:40px auto;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,0.1)}
      .head{background:linear-gradient(135deg,#0f172a,#1e3a5f);padding:44px 40px;text-align:center}
      .head h1{color:#fff;margin:0;font-size:26px;font-weight:800}
      .badge{display:inline-block;background:#ef4444;color:#fff;padding:7px 22px;border-radius:100px;font-size:12px;font-weight:700;letter-spacing:1px;margin-top:18px}
      .body{padding:40px}
      .txt{font-size:14px;color:#475569;line-height:1.8;margin-bottom:20px}
      .reason{background:#fef2f2;border-left:4px solid #ef4444;padding:14px 18px;border-radius:8px;font-size:13px;color:#991b1b;margin:20px 0}
      .foot{background:#f8fafc;padding:22px 40px;text-align:center;border-top:1px solid #e2e8f0;font-size:12px;color:#94a3b8}
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="head">
        <h1>🎓 EduManage</h1>
        <div class="badge">APPLICATION STATUS UPDATE</div>
      </div>
      <div class="body">
        <div class="hi">Dear ${request.principalName || 'School Admin'},</div>
        <div class="txt">Thank you for applying to join EduManage. After careful review of your application for <strong>${request.schoolName}</strong>, we're unable to approve it at this time.</div>
        ${reason ? `<div class="reason"><strong>Reason:</strong> ${reason}</div>` : ''}
        <div class="txt">You are welcome to reapply after addressing the above concerns, or contact our support team if you have questions.</div>
      </div>
      <div class="foot"><strong>EduManage Team</strong> · support@edumanage.com</div>
    </div>
  </body>
  </html>`;

  return api.sendTransacEmail(email);
};

export const sendAdminCredentialsEmail = async (adminUser, loginId, password, schoolName) => {
  const email = new SibApiV3Sdk.SendSmtpEmail();

  email.subject = `🎓 Your Admin Account is Ready — EduManage`;
  email.sender = SENDER;
  email.to = [{ email: adminUser.email, name: adminUser.name }];

  email.htmlContent = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <style>
      body{font-family:'Segoe UI',Arial,sans-serif;background:#f1f5f9;margin:0;padding:0}
      .wrap{max-width:600px;margin:40px auto;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,0.1)}
      .head{background:linear-gradient(135deg,#0f172a,#1e3a5f);padding:44px 40px;text-align:center}
      .head h1{color:#fff;margin:0;font-size:26px;font-weight:800;letter-spacing:-0.5px}
      .head p{color:#94a3b8;margin:6px 0 0;font-size:14px}
      .approved{display:inline-block;background:#3b82f6;color:#fff;padding:7px 22px;border-radius:100px;font-size:12px;font-weight:700;letter-spacing:1px;margin-top:18px}
      .body{padding:40px}
      .hi{font-size:17px;font-weight:700;color:#0f172a;margin-bottom:12px}
      .txt{font-size:14px;color:#475569;line-height:1.8;margin-bottom:24px}
      .cred-box{background:#f8fafc;border:2px solid #e2e8f0;border-radius:14px;padding:28px;margin:28px 0}
      .cred-box h3{margin:0 0 20px;font-size:15px;color:#0f172a;font-weight:700}
      .row{display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-bottom:1px solid #f1f5f9}
      .row:last-child{border:none}
      .lbl{font-size:12px;color:#94a3b8;font-weight:600;text-transform:uppercase;letter-spacing:.5px}
      .val{font-size:14px;color:#0f172a;font-weight:700;font-family:'Courier New',monospace;background:#fff;padding:6px 14px;border-radius:8px;border:1px solid #e2e8f0}
      .warn{background:#fef3c7;border-left:4px solid #f59e0b;padding:14px 18px;border-radius:8px;font-size:13px;color:#92400e;margin-bottom:24px}
      .btn{display:block;text-align:center;background:linear-gradient(135deg,#3b82f6,#1d4ed8);color:#fff;text-decoration:none;padding:15px 32px;border-radius:12px;font-size:15px;font-weight:700;margin:28px 0}
      .foot{background:#f8fafc;padding:22px 40px;text-align:center;border-top:1px solid #e2e8f0;font-size:12px;color:#94a3b8}
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="head">
        <h1>🎓 EduManage</h1>
        <p>School Management Platform</p>
        <div class="approved">✓ ADMIN ACCOUNT CREATED</div>
      </div>
      <div class="body">
        <div class="hi">Dear ${adminUser.name},</div>
        <div class="txt">
          An admin account has been created for you at <strong>${schoolName}</strong> by the Principal.
          Use the credentials below to access your dashboard.
        </div>

        <div class="cred-box">
          <h3>🔐 Your Login Credentials</h3>
          <div class="row"><span class="lbl">School</span><span class="val">${schoolName}</span></div>
          <div class="row"><span class="lbl">Role</span><span class="val">Admin</span></div>
          <div class="row"><span class="lbl">Login ID</span><span class="val">${loginId}</span></div>
          <div class="row"><span class="lbl">Password</span><span class="val">${password}</span></div>
        </div>

        <div class="warn">
          ⚠️ <strong>Security Notice:</strong> Please change your password immediately after your first login.
        </div>

        <a href="${process.env.APP_URL || 'http://localhost:5173'}/login" class="btn">
          Login to Your Dashboard →
        </a>
      </div>
      <div class="foot">
        <strong>EduManage Team</strong> · support@edumanage.com<br>
        © ${new Date().getFullYear()} EduManage. All rights reserved.
      </div>
    </div>
  </body>
  </html>`;

  email.textContent = `Dear ${adminUser.name},\n\nYour admin account for "${schoolName}" is ready.\n\nLogin ID: ${loginId}\nPassword: ${password}\n\\nPlease change your password after first login.\n\nEduManage Team`;

  return api.sendTransacEmail(email);
};

export const sendTeacherCredentialsEmail = async (teacherUser, loginId, password, schoolName) => {
  const email = new SibApiV3Sdk.SendSmtpEmail();

  email.subject = `📚 Your Teacher Account is Ready — EduManage`;
  email.sender = SENDER;
  email.to = [{ email: teacherUser.email, name: teacherUser.name }];

  email.htmlContent = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <style>
      body{font-family:'Segoe UI',Arial,sans-serif;background:#f1f5f9;margin:0;padding:0}
      .wrap{max-width:600px;margin:40px auto;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,0.1)}
      .head{background:linear-gradient(135deg,#0f172a,#1e3a5f);padding:44px 40px;text-align:center}
      .head h1{color:#fff;margin:0;font-size:26px;font-weight:800}
      .approved{display:inline-block;background:#10b981;color:#fff;padding:7px 22px;border-radius:100px;font-size:12px;font-weight:700;margin-top:18px}
      .body{padding:40px}
      .hi{font-size:17px;font-weight:700;color:#0f172a;margin-bottom:12px}
      .txt{font-size:14px;color:#475569;line-height:1.8;margin-bottom:24px}
      .cred-box{background:#f8fafc;border:2px solid #e2e8f0;border-radius:14px;padding:28px;margin:28px 0}
      .row{display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid #f1f5f9}
      .row:last-child{border:none}
      .lbl{font-size:12px;color:#94a3b8;font-weight:600}
      .val{font-size:14px;color:#0f172a;font-weight:700;font-family:monospace}
      .btn{display:block;text-align:center;background:#10b981;color:#fff;padding:14px;border-radius:10px;text-decoration:none;margin-top:20px}
      .foot{text-align:center;font-size:12px;color:#94a3b8;padding:20px}
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="head">
        <h1>📚 EduManage</h1>
        <div class="approved">TEACHER ACCOUNT CREATED</div>
      </div>

      <div class="body">
        <div class="hi">Hello ${teacherUser.name},</div>

        <div class="txt">
          Your teacher account has been created for <strong>${schoolName}</strong>.
          You can now log in and start managing your classes.
        </div>

        <div class="cred-box">
          <div class="row"><span class="lbl">Role</span><span class="val">Teacher</span></div>
          <div class="row"><span class="lbl">Login ID</span><span class="val">${loginId}</span></div>
          <div class="row"><span class="lbl">Password</span><span class="val">${password}</span></div>
        </div>

        <a href="${process.env.APP_URL || 'http://localhost:5173'}/login" class="btn">
          Login Now
        </a>

        <div class="txt" style="font-size:12px;color:#94a3b8">
          ⚠️ Please change your password after first login.
        </div>
      </div>

      <div class="foot">
        EduManage Team • support@edumanage.com
      </div>
    </div>
  </body>
  </html>
  `;

  email.textContent = `
Hello ${teacherUser.name},

Your teacher account for "${schoolName}" is ready.

Login ID: ${loginId}
Password: ${password}

Login here: ${process.env.APP_URL || 'http://localhost:5173'}/login

Please change your password after first login.

EduManage Team
`;

  return api.sendTransacEmail(email);
};

const baseStyles = `
  body { font-family: 'Segoe UI', Arial, sans-serif; background: #f1f5f9; margin: 0; padding: 0; }
  .wrap { max-width: 620px; margin: 40px auto; background: #fff; border-radius: 20px; overflow: hidden; box-shadow: 0 8px 40px rgba(0,0,0,0.10); }
  .header { background: linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%); padding: 48px 40px 36px; text-align: center; }
  .header-logo { color: #fff; margin: 0 0 4px; font-size: 28px; font-weight: 800; letter-spacing: -0.5px; }
  .header-sub { color: #94a3b8; font-size: 13px; margin: 0 0 18px; }
  .badge { display: inline-block; padding: 7px 24px; border-radius: 100px; font-size: 11px; font-weight: 700; letter-spacing: 1.2px; text-transform: uppercase; }
  .body { padding: 44px 40px; }
  .greeting { font-size: 18px; font-weight: 700; color: #0f172a; margin-bottom: 10px; }
  .txt { font-size: 14px; color: #475569; line-height: 1.85; margin-bottom: 22px; }
  .divider { border: none; border-top: 1px solid #f1f5f9; margin: 28px 0; }
  .footer { background: #f8fafc; padding: 24px 40px; text-align: center; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8; line-height: 1.7; }
  .footer strong { color: #64748b; }
`;

const credBoxStyles = `
  .cred-box { background: #f8fafc; border: 1.5px solid #e2e8f0; border-radius: 16px; padding: 30px 28px; margin: 28px 0; }
  .cred-box-title { font-size: 13px; font-weight: 700; color: #0f172a; margin: 0 0 20px; display: flex; align-items: center; gap: 8px; }
  .cred-row { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid #f1f5f9; }
  .cred-row:last-child { border-bottom: none; padding-bottom: 0; }
  .cred-label { font-size: 11px; font-weight: 600; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.6px; }
  .cred-value { font-size: 13px; font-weight: 700; color: #0f172a; font-family: 'Courier New', monospace; background: #fff; padding: 6px 14px; border-radius: 8px; border: 1px solid #e2e8f0; }
`;

const warnBoxStyles = `
  .warn-box { background: #fffbeb; border-left: 4px solid #f59e0b; border-radius: 0 10px 10px 0; padding: 14px 18px; font-size: 13px; color: #92400e; margin-bottom: 26px; line-height: 1.6; }
`;

const ctaButtonStyles = `
  .cta-btn { display: block; text-align: center; text-decoration: none; padding: 16px 32px; border-radius: 12px; font-size: 15px; font-weight: 700; margin: 28px 0 10px; }
`;

const infoCardStyles = `
  .info-card { background: #f0f9ff; border: 1.5px solid #bae6fd; border-radius: 14px; padding: 22px 24px; margin: 24px 0; }
  .info-card-title { font-size: 13px; font-weight: 700; color: #0369a1; margin: 0 0 14px; }
  .info-row { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 10px; font-size: 13px; color: #0c4a6e; line-height: 1.6; }
  .info-row:last-child { margin-bottom: 0; }
  .info-dot { width: 6px; height: 6px; border-radius: 50%; background: #0ea5e9; margin-top: 6px; flex-shrink: 0; }
`;

export const sendOrganizationCredentialsEmail = async (
  request,
  organizationId,
  plainPassword,
  branchCreationId
) => {
  const email = new SibApiV3Sdk.SendSmtpEmail();

  email.subject = `🎉 Welcome to EduManage — Your Organization is Live!`;
  email.sender = SENDER;
  email.to = [
    {
      email: request.officialEmail,
      name: request.organizationName,
    },
  ];

  email.htmlContent = `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>Organization Approved — EduManage</title>
    <style>
      ${baseStyles}
      ${credBoxStyles}
      ${warnBoxStyles}
      ${ctaButtonStyles}
      ${infoCardStyles}

      .badge-approved { background: #22c55e; color: #fff; }
      .cta-btn-primary { background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: #fff; }

      .org-banner {
        background: linear-gradient(135deg, #eff6ff, #dbeafe);
        border: 1.5px solid #bfdbfe;
        border-radius: 14px;
        padding: 20px 24px;
        margin-bottom: 28px;
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .org-banner-icon { font-size: 36px; }
      .org-banner-name { font-size: 17px; font-weight: 800; color: #1e3a5f; margin: 0 0 2px; }
      .org-banner-id { font-size: 12px; color: #64748b; font-family: monospace; }

      .steps-list { counter-reset: step; list-style: none; padding: 0; margin: 0; }
      .steps-list li {
        counter-increment: step;
        display: flex;
        align-items: flex-start;
        gap: 14px;
        padding: 10px 0;
        border-bottom: 1px solid #f1f5f9;
        font-size: 13px;
        color: #334155;
        line-height: 1.6;
      }
      .steps-list li:last-child { border-bottom: none; }
      .step-num {
        min-width: 26px; height: 26px;
        background: #3b82f6; color: #fff;
        border-radius: 50%; display: flex;
        align-items: center; justify-content: center;
        font-size: 12px; font-weight: 700; flex-shrink: 0;
      }
    </style>
  </head>
  <body>
    <div class="wrap">

      <!-- Header -->
      <div class="header">
        <h1 class="header-logo">🎓 EduManage</h1>
        <p class="header-sub">School Management Platform</p>
        <span class="badge badge-approved">✓ Organization Approved &amp; Active</span>
      </div>

      <!-- Body -->
      <div class="body">

        <div class="greeting">Welcome aboard, ${request.adminName}!</div>
        <div class="txt">
          Your organization <strong>${request.organizationName}</strong> has been reviewed and
          <strong style="color:#16a34a">approved</strong>. Your account is now live on EduManage.
          Use the credentials below to sign in and start setting up your institution.
        </div>

        <!-- Org Banner -->
        <div class="org-banner">
          <div class="org-banner-icon">🏫</div>
          <div>
            <div class="org-banner-name">${request.organizationName}</div>
            <div class="org-banner-id">ID: ${organizationId}</div>
          </div>
        </div>

        <!-- Login Credentials -->
        <div class="cred-box">
          <div class="cred-box-title">🔐 Organization Login Credentials</div>

          <div class="cred-row">
            <span class="cred-label">Organization Name</span>
            <span class="cred-value">${request.organizationName}</span>
          </div>
          <div class="cred-row">
            <span class="cred-label">Organization ID / Login</span>
            <span class="cred-value">${organizationId}</span>
          </div>
          <div class="cred-row">
            <span class="cred-label">Temporary Password</span>
            <span class="cred-value">${plainPassword}</span>
          </div>
          <div class="cred-row">
            <span class="cred-label">Branch Creation Token</span>
            <span class="cred-value">${branchCreationId}</span>
          </div>
        </div>

        <!-- Security Warning -->
        <div class="warn-box">
          ⚠️ <strong>Security Notice:</strong> These are temporary credentials.
          Please log in and change your password immediately. Never share your credentials
          or Branch Creation Token with unauthorised personnel.
        </div>

        <!-- CTA -->
        <a href="${APP_URL}/organization/login" class="cta-btn cta-btn-primary">
          Log In to Your Dashboard →
        </a>

        <hr class="divider" />

        <!-- Getting Started -->
        <div class="info-card">
          <div class="info-card-title">🚀 Getting Started — What to do next</div>
          <ul class="steps-list">
            <li>
              <span class="step-num">1</span>
              <span>Log in with your Organization ID &amp; temporary password, then change your password immediately.</span>
            </li>
            <li>
              <span class="step-num">2</span>
              <span>Complete your organization profile — upload your logo, set your academic board, and configure sections.</span>
            </li>
            <li>
              <span class="step-num">3</span>
              <span>Use the <strong>Branch Creation Token</strong> to create your school branches (if Multi-Branch).</span>
            </li>
            <li>
              <span class="step-num">4</span>
              <span>Invite Principals and Admins to their respective branches from the dashboard.</span>
            </li>
          </ul>
        </div>

        <div class="txt" style="font-size:13px; color:#94a3b8; margin-top:20px;">
          Questions? Our support team is available at
          <a href="mailto:support@edumanage.com" style="color:#3b82f6;">support@edumanage.com</a>
        </div>

      </div>

      <!-- Footer -->
      <div class="footer">
        <strong>EduManage Team</strong><br/>
        support@edumanage.com · <a href="${APP_URL}" style="color:#94a3b8;">${APP_URL}</a><br/>
        © ${YEAR} EduManage. All rights reserved.
      </div>

    </div>
  </body>
  </html>`;

  email.textContent = `
Welcome to EduManage, ${request.adminName}!

Your organization "${request.organizationName}" has been approved and is now active.

─── Login Credentials ───────────────────────────────
Organization ID / Login : ${organizationId}
Temporary Password      : ${plainPassword}
Branch Creation Token   : ${branchCreationId}
Login URL               : ${APP_URL}/organization/login
─────────────────────────────────────────────────────

⚠ Please change your password immediately after first login.
Never share your Branch Creation Token with unauthorised personnel.

Getting Started:
1. Log in and change your password.
2. Complete your organization profile.
3. Use the Branch Creation Token to create school branches.
4. Invite Principals and Admins from the dashboard.

Need help? support@edumanage.com

EduManage Team
© ${YEAR} EduManage. All rights reserved.
  `.trim();

  return api.sendTransacEmail(email);
};

export const sendOrganizationRejectionEmail = async (request, reason) => {
  const email = new SibApiV3Sdk.SendSmtpEmail();

  email.subject = `Update on Your EduManage Organization Application`;
  email.sender = SENDER;
  email.to = [
    {
      email: request.officialEmail,
      name: request.adminName || request.organizationName,
    },
  ];

  const reasonBlock = reason
    ? `
        <div style="
          background:#fef2f2;
          border-left: 4px solid #ef4444;
          border-radius: 0 12px 12px 0;
          padding: 16px 20px;
          margin: 24px 0;
        ">
          <div style="font-size:12px;font-weight:700;color:#ef4444;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:8px;">
            Reason for Rejection
          </div>
          <div style="font-size:14px;color:#7f1d1d;line-height:1.7;">${reason}</div>
        </div>`
    : `
        <div style="
          background:#f8fafc;
          border-left: 4px solid #94a3b8;
          border-radius: 0 12px 12px 0;
          padding: 16px 20px;
          margin: 24px 0;
          font-size:14px; color:#64748b; line-height:1.7;
        ">
          No specific reason was provided. Please contact our support team for more details.
        </div>`;

  const submittedDate = request.createdAt
    ? new Date(request.createdAt).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
    : 'N/A';

  email.htmlContent = `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8"/>
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>Application Status — EduManage</title>
    <style>
      ${baseStyles}
      ${infoCardStyles}

      .badge-rejected { background: #ef4444; color: #fff; }

      .app-summary {
        background: #f8fafc;
        border: 1.5px solid #e2e8f0;
        border-radius: 14px;
        padding: 24px;
        margin: 24px 0;
      }
      .app-summary-title {
        font-size: 12px; font-weight: 700; color: #94a3b8;
        text-transform: uppercase; letter-spacing: 0.6px;
        margin: 0 0 16px;
      }
      .app-row {
        display: flex; justify-content: space-between;
        align-items: center; padding: 10px 0;
        border-bottom: 1px solid #f1f5f9;
        font-size: 13px;
      }
      .app-row:last-child { border-bottom: none; padding-bottom: 0; }
      .app-key { color: #94a3b8; font-weight: 600; }
      .app-val { color: #0f172a; font-weight: 600; }

      .next-steps {
        background: #f0fdf4;
        border: 1.5px solid #bbf7d0;
        border-radius: 14px;
        padding: 24px;
        margin: 24px 0;
      }
      .next-steps-title {
        font-size: 13px; font-weight: 700; color: #15803d; margin: 0 0 14px;
      }
      .next-step-item {
        display: flex; gap: 12px; align-items: flex-start;
        font-size: 13px; color: #14532d; margin-bottom: 12px; line-height: 1.6;
      }
      .next-step-item:last-child { margin-bottom: 0; }
      .ns-icon { font-size: 16px; flex-shrink: 0; margin-top: 1px; }
    </style>
  </head>
  <body>
    <div class="wrap">

      <!-- Header -->
      <div class="header">
        <h1 class="header-logo">🎓 EduManage</h1>
        <p class="header-sub">School Management Platform</p>
        <span class="badge badge-rejected">Application Status Update</span>
      </div>

      <!-- Body -->
      <div class="body">

        <div class="greeting">Dear ${request.adminName || 'Applicant'},</div>
        <div class="txt">
          Thank you for your interest in joining <strong>EduManage</strong> and for the time
          you invested in submitting your application for
          <strong>${request.organizationName}</strong>.
        </div>

        <div class="txt">
          After a thorough review of your application, we regret to inform you that we are
          <strong style="color:#dc2626;">unable to approve</strong> your request at this time.
        </div>

        <!-- Rejection Reason -->
        ${reasonBlock}

        <!-- Application Summary -->
        <div class="app-summary">
          <div class="app-summary-title">📋 Application Summary</div>
          <div class="app-row">
            <span class="app-key">Organization</span>
            <span class="app-val">${request.organizationName}</span>
          </div>
          <div class="app-row">
            <span class="app-key">Type</span>
            <span class="app-val">${request.organizationType}</span>
          </div>
          <div class="app-row">
            <span class="app-key">Official Email</span>
            <span class="app-val">${request.officialEmail}</span>
          </div>
          <div class="app-row">
            <span class="app-key">Submitted On</span>
            <span class="app-val">${submittedDate}</span>
          </div>
          <div class="app-row">
            <span class="app-key">Status</span>
            <span class="app-val" style="color:#dc2626;">Rejected</span>
          </div>
        </div>

        <!-- Next Steps -->
        <div class="next-steps">
          <div class="next-steps-title">✅ What you can do next</div>
          <div class="next-step-item">
            <span class="ns-icon">📝</span>
            <span>
              Review the reason above, address the concerns, and
              <strong>re-submit a new application</strong> once resolved.
            </span>
          </div>
          <div class="next-step-item">
            <span class="ns-icon">📧</span>
            <span>
              If you believe this decision was made in error or need clarification,
              contact us at
              <a href="mailto:support@edumanage.com" style="color:#16a34a;">support@edumanage.com</a>.
            </span>
          </div>
          <div class="next-step-item">
            <span class="ns-icon">📄</span>
            <span>
              Ensure all submitted documents are valid, legible, and up to date
              before re-applying.
            </span>
          </div>
        </div>

        <div class="txt" style="font-size:13px; color:#94a3b8; margin-top:8px;">
          We appreciate your understanding and hope to welcome your institution
          to the EduManage platform in the future.
        </div>

      </div>

      <!-- Footer -->
      <div class="footer">
        <strong>EduManage Team</strong><br/>
        support@edumanage.com · <a href="${APP_URL}" style="color:#94a3b8;">${APP_URL}</a><br/>
        © ${YEAR} EduManage. All rights reserved.
      </div>

    </div>
  </body>
  </html>`;

  email.textContent = `
Dear ${request.adminName || 'Applicant'},

Thank you for applying to join EduManage with "${request.organizationName}".

After careful review, we are unable to approve your application at this time.

${reason ? `Reason: ${reason}` : 'No specific reason was provided. Please contact support for details.'}

─── Application Summary ──────────────────────────
Organization  : ${request.organizationName}
Type          : ${request.organizationType}
Official Email: ${request.officialEmail}
Submitted On  : ${submittedDate}
Status        : Rejected
──────────────────────────────────────────────────

What you can do next:
• Address the concerns above and re-submit a new application.
• Contact support@edumanage.com if you need clarification or believe this is an error.
• Ensure all documents are valid and up to date before re-applying.

We hope to welcome your institution in the future.

EduManage Team
© ${YEAR} EduManage. All rights reserved.
  `.trim();

  return api.sendTransacEmail(email);
};

export const sendAccountantCredentialsEmail = async (accountantUser, loginId, password, schoolName) => {
  const email = new SibApiV3Sdk.SendSmtpEmail();

  email.subject = `🧾 Your Accountant Account is Ready — EduManage`;
  email.sender = SENDER;
  email.to = [{ email: accountantUser.email, name: accountantUser.name }];

  email.htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <style>
            body{font-family:'Segoe UI',Arial,sans-serif;background:#f1f5f9;margin:0;padding:0}
            .wrap{max-width:600px;margin:40px auto;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,0.1)}
            .head{background:linear-gradient(135deg,#0f172a,#1e3a5f);padding:44px 40px;text-align:center}
            .head h1{color:#fff;margin:0;font-size:26px;font-weight:800}
            .badge{display:inline-block;background:#10b981;color:#fff;padding:7px 22px;border-radius:100px;font-size:12px;font-weight:700;margin-top:18px}
            .body{padding:40px}
            .hi{font-size:17px;font-weight:700;color:#0f172a;margin-bottom:12px}
            .txt{font-size:14px;color:#475569;line-height:1.8;margin-bottom:24px}
            .cred-box{background:#f8fafc;border:2px solid #e2e8f0;border-radius:14px;padding:28px;margin:28px 0}
            .cred-box h3{margin:0 0 20px;font-size:15px;color:#0f172a;font-weight:700}
            .row{display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-bottom:1px solid #f1f5f9}
            .row:last-child{border:none}
            .lbl{font-size:12px;color:#94a3b8;font-weight:600;text-transform:uppercase;letter-spacing:.5px}
            .val{font-size:14px;color:#0f172a;font-weight:700;font-family:'Courier New',monospace;background:#fff;padding:6px 14px;border-radius:8px;border:1px solid #e2e8f0}
            .warn{background:#fef3c7;border-left:4px solid #f59e0b;padding:14px 18px;border-radius:8px;font-size:13px;color:#92400e;margin-bottom:24px}
            .btn{display:block;text-align:center;background:linear-gradient(135deg,#10b981,#059669);color:#fff;text-decoration:none;padding:15px 32px;border-radius:12px;font-size:15px;font-weight:700;margin:28px 0}
            .foot{background:#f8fafc;padding:22px 40px;text-align:center;border-top:1px solid #e2e8f0;font-size:12px;color:#94a3b8}
        </style>
    </head>
    <body>
        <div class="wrap">
            <div class="head">
                <h1>🎓 EduManage</h1>
                <p style="color:#94a3b8;margin:6px 0 0;font-size:14px">School Management Platform</p>
                <div class="badge">✓ ACCOUNTANT ACCOUNT CREATED</div>
            </div>
            <div class="body">
                <div class="hi">Hello ${accountantUser.name},</div>
                <div class="txt">
                    Your accountant account has been created for <strong>${schoolName || "your school"}</strong>.
                    Use the credentials below to access your dashboard and manage school finances.
                </div>

                <div class="cred-box">
                    <h3>🔐 Your Login Credentials</h3>
                    <div class="row"><span class="lbl">School</span><span class="val">${schoolName || "—"}</span></div>
                    <div class="row"><span class="lbl">Role</span><span class="val">Accountant</span></div>
                    <div class="row"><span class="lbl">Login ID</span><span class="val">${loginId}</span></div>
                    <div class="row"><span class="lbl">Password</span><span class="val">${password}</span></div>
                </div>

                <div class="warn">
                    ⚠️ <strong>Security Notice:</strong> Please change your password immediately after your first login. Never share your credentials with anyone.
                </div>

                <a href="${process.env.APP_URL || 'http://localhost:5173'}/login" class="btn">
                    Login to Your Dashboard →
                </a>

                <div class="txt" style="font-size:13px;color:#94a3b8">
                    Need help? Contact us at support@edumanage.com anytime.
                </div>
            </div>
            <div class="foot">
                <strong>EduManage Team</strong> · support@edumanage.com<br>
                © ${new Date().getFullYear()} EduManage. All rights reserved.
            </div>
        </div>
    </body>
    </html>`;

  email.textContent = `Hello ${accountantUser.name},\n\nYour accountant account for "${schoolName}" is ready.\n\nLogin ID: ${loginId}\nPassword: ${password}\nLogin URL: ${process.env.APP_URL || 'http://localhost:5173'}/login\n\nPlease change your password after first login.\n\nEduManage Team`;

  return api.sendTransacEmail(email);
};