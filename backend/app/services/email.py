import logging
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import aiosmtplib
from app.config import get_settings

settings = get_settings()
logger = logging.getLogger(__name__)


async def send_email(to: str, subject: str, body: str) -> bool:
    if not settings.smtp_enabled:
        logger.info("SMTP disabled. Would send email to %s: %s", to, subject)
        return False

    message = MIMEMultipart()
    message["From"] = settings.smtp_from
    message["To"] = to
    message["Subject"] = subject
    message.attach(MIMEText(body, "html"))

    try:
        await aiosmtplib.send(
            message,
            hostname=settings.smtp_host,
            port=settings.smtp_port,
            username=settings.smtp_user,
            password=settings.smtp_password,
            start_tls=True,
        )
        return True
    except Exception as e:
        logger.error("Failed to send email: %s", e)
        return False


async def notify_admin_new_project(admin_email: str, project_data: dict) -> None:
    body = f"""
    <h2>New Project Request</h2>
    <p><strong>Name:</strong> {project_data['full_name']}</p>
    <p><strong>Email:</strong> {project_data['email']}</p>
    <p><strong>Phone:</strong> {project_data['phone']}</p>
    <p><strong>Business:</strong> {project_data['business_name']}</p>
    <p><strong>Project Type:</strong> {project_data['project_type']}</p>
    <p><strong>Description:</strong> {project_data['project_description']}</p>
    """
    await send_email(admin_email, "New Project Request Received", body)


async def notify_client_project_update(client_email: str, status: str, message: str = "") -> None:
    body = f"""
    <h2>Project Status Update</h2>
    <p>Your project status has been updated to: <strong>{status}</strong></p>
    {f'<p>{message}</p>' if message else ''}
    <p>Log in to your client dashboard to view details and communicate with our team.</p>
    """
    await send_email(client_email, f"Project Update: {status}", body)


async def notify_admin_contact(admin_email: str, contact_data: dict) -> None:
    body = f"""
    <h2>New Contact Form Submission</h2>
    <p><strong>Name:</strong> {contact_data['name']}</p>
    <p><strong>Email:</strong> {contact_data['email']}</p>
    <p><strong>Subject:</strong> {contact_data['subject']}</p>
    <p><strong>Message:</strong> {contact_data['message']}</p>
    """
    await send_email(admin_email, "New Contact Form Submission", body)
