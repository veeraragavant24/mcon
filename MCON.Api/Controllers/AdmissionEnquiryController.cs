
using System.Net;
using System.Net.Mail;
using Microsoft.AspNetCore.Mvc;

namespace MadhaNursing.Api.Controllers
{
    [ApiController]
    [Route("api/admission-enquiry")]
    public class AdmissionEnquiryController : ControllerBase
    {
        private readonly IConfiguration _configuration;
        private readonly ILogger<AdmissionEnquiryController> _logger;

        public AdmissionEnquiryController(
            IConfiguration configuration,
            ILogger<AdmissionEnquiryController> logger)
        {
            _configuration = configuration;
            _logger = logger;
        }

        [HttpPost]
        public async Task<IActionResult> SubmitEnquiry(
            [FromBody] AdmissionEnquiryRequest request)
        {
            if (request == null)
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Invalid enquiry request."
                });
            }

            var name = request.Name?.Trim() ?? "";
            var email = request.Email?.Trim() ?? "";
            var phone = request.Phone?.Trim();
            var course = request.Course?.Trim();
            var message = request.Message?.Trim();

            // VALIDATION

            if (string.IsNullOrWhiteSpace(name))
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Name is required."
                });
            }

            if (name.Length > 100)
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Name must not exceed 100 characters."
                });
            }

            if (!IsValidEmail(email))
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Please enter a valid email address."
                });
            }

            if (!string.IsNullOrWhiteSpace(phone) && phone.Length > 20)
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Invalid phone number."
                });
            }

            if (!string.IsNullOrWhiteSpace(course) && course.Length > 150)
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Course name is too long."
                });
            }

            if (!string.IsNullOrWhiteSpace(message) && message.Length > 3000)
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Message must not exceed 3000 characters."
                });
            }

            try
            {
                // EMAIL CONFIGURATION

                var smtpServer =
                    _configuration["EmailSettings:SmtpServer"];

                var smtpPortText =
                    _configuration["EmailSettings:SmtpPort"];

                var emailUser =
                    _configuration["EmailSettings:EmailUser"];

                var emailPassword =
                    _configuration["EmailSettings:EmailPassword"];

                var collegeEmail =
                    _configuration["EmailSettings:CollegeEmail"];

                if (string.IsNullOrWhiteSpace(smtpServer) ||
                    string.IsNullOrWhiteSpace(smtpPortText) ||
                    string.IsNullOrWhiteSpace(emailUser) ||
                    string.IsNullOrWhiteSpace(emailPassword) ||
                    string.IsNullOrWhiteSpace(collegeEmail))
                {
                    _logger.LogError("Email configuration is incomplete.");

                    return StatusCode(500, new
                    {
                        success = false,
                        message = "Email service configuration is missing."
                    });
                }

                if (!int.TryParse(smtpPortText, out int smtpPort))
                {
                    return StatusCode(500, new
                    {
                        success = false,
                        message = "Invalid SMTP port configuration."
                    });
                }

                // COMMON SMTP CLIENT

                using var smtp = new SmtpClient(smtpServer, smtpPort)
                {
                    EnableSsl = true,
                    UseDefaultCredentials = false,
                    Credentials = new NetworkCredential(
                        emailUser,
                        emailPassword
                    ),
                    DeliveryMethod = SmtpDeliveryMethod.Network
                };

                // COLLEGE NOTIFICATION EMAIL

                var safeName = WebUtility.HtmlEncode(name);
                var safeEmail = WebUtility.HtmlEncode(email);
                var safePhone = WebUtility.HtmlEncode(
                    phone ?? "Not provided"
                );
                var safeCourse = WebUtility.HtmlEncode(
                    course ?? "Not selected"
                );
                var safeMessage = WebUtility.HtmlEncode(
                    message ?? "No message provided"
                ).Replace("\r\n", "<br>").Replace("\n", "<br>");

                using var collegeMail = new MailMessage();

                collegeMail.From = new MailAddress(
                    emailUser,
                    "Madha College of Nursing"
                );

                collegeMail.To.Add(collegeEmail);

                collegeMail.ReplyToList.Add(
                    new MailAddress(email)
                );

                collegeMail.Subject =
                    $"New Admission Enquiry - {CleanHeaderValue(name)}";

                collegeMail.IsBodyHtml = true;

                collegeMail.Body = $@"
<!DOCTYPE html>
<html>
<body style='font-family:Arial,sans-serif;color:#172554;line-height:1.6;'>
    <div style='max-width:650px;margin:auto;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;'>
        <div style='background:#071A36;padding:25px;color:white;'>
            <h2 style='margin:0;color:#F2CB75;'>New Admission Enquiry</h2>
            <p style='margin:8px 0 0;color:#ffffff;'>Madha College of Nursing</p>
        </div>
        <div style='padding:25px;'>
            <p><strong>Student Name:</strong><br>{safeName}</p>
            <p><strong>Email:</strong><br>{safeEmail}</p>
            <p><strong>Phone:</strong><br>{safePhone}</p>
            <p><strong>Programme:</strong><br>{safeCourse}</p>
            <p><strong>Message:</strong><br>{safeMessage}</p>
        </div>
        <div style='background:#f5f7fc;padding:15px;text-align:center;'>
            Madha College of Nursing - Website Admission Enquiry
        </div>
    </div>
</body>
</html>";

                // SEND COLLEGE EMAIL FIRST

                await smtp.SendMailAsync(collegeMail);

                // STUDENT CONFIRMATION EMAIL

                using var studentMail = new MailMessage();

                studentMail.From = new MailAddress(
                    emailUser,
                    "Madha College of Nursing"
                );

                studentMail.To.Add(email);

                studentMail.Subject =
                    "Admission Enquiry Received - Madha College of Nursing";

                studentMail.IsBodyHtml = true;

                studentMail.Body = $@"
<!DOCTYPE html>
<html>
<body style='font-family:Arial,sans-serif;color:#172554;line-height:1.6;'>
    <div style='max-width:650px;margin:auto;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;'>
        <div style='background:#071A36;padding:25px;color:white;'>
            <h2 style='margin:0;color:#F2CB75;'>Thank You, {safeName}!</h2>
            <p style='margin:8px 0 0;'>Madha College of Nursing</p>
        </div>
        <div style='padding:25px;'>
            <p>Dear {safeName},</p>
            <p>We have successfully received your admission enquiry.</p>
            <p>Our admissions team will review your details and contact you soon.</p>
            <p><strong>Programme:</strong> {safeCourse}</p>
            <p>Thank you for your interest in Madha College of Nursing.</p>
            <p>Warm regards,<br><strong>Admissions Team</strong><br>Madha College of Nursing</p>
        </div>
        <div style='background:#f5f7fc;padding:15px;text-align:center;'>
            Shaping Compassionate Nursing Professionals
        </div>
    </div>
</body>
</html>";

                await smtp.SendMailAsync(studentMail);

                _logger.LogInformation(
                    "Admission enquiry emails sent for {Email}.",
                    email
                );

                return Ok(new
                {
                    success = true,
                    message = "Your enquiry has been submitted successfully. A confirmation email has been sent."
                });
            }
            catch (SmtpException ex)
            {
                _logger.LogError(
                    ex,
                    "SMTP error while processing admission enquiry."
                );

                return StatusCode(500, new
                {
                    success = false,
                    message = "Unable to send your enquiry at this time. Please try again later."
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(
                    ex,
                    "Error processing admission enquiry."
                );

                return StatusCode(500, new
                {
                    success = false,
                    message = "Unable to process your enquiry."
                });
            }
        }

        private static bool IsValidEmail(string email)
        {
            if (string.IsNullOrWhiteSpace(email) || email.Length > 254)
                return false;

            try
            {
                var address = new MailAddress(email);

                return address.Address.Equals(
                    email,
                    StringComparison.OrdinalIgnoreCase
                );
            }
            catch
            {
                return false;
            }
        }

        private static string CleanHeaderValue(string value)
        {
            return value
                .Replace("\r", " ")
                .Replace("\n", " ")
                .Trim();
        }
    }

    public class AdmissionEnquiryRequest
    {
        public string Name { get; set; } = "";
        public string Email { get; set; } = "";
        public string? Phone { get; set; }
        public string? Course { get; set; }
        public string? Message { get; set; }
    }
}
