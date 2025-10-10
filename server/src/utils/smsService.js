const twilio = require('twilio');
const ErrorResponse = require('./errorResponse');
const logger = require('./logger');

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER;

const client = twilio(accountSid, authToken);

/**
 * Send an SMS
 * @param {string} to - Recipient phone number (with country code)
 * @param {string} message - Message to send
 * @returns {Promise<Object>} - Result of the send operation
 */
const sendSMS = async (to, message) => {
  try {
    if (!to || !message) {
      throw new ErrorResponse('Recipient and message are required', 400);
    }

    const result = await client.messages.create({
      body: message,
      from: twilioPhoneNumber,
      to,
    });

    logger.info(`SMS sent to ${to}: ${result.sid}`);
    return { success: true, sid: result.sid };
  } catch (error) {
    logger.error('Error sending SMS:', error);
    throw new ErrorResponse('Failed to send SMS', 500);
  }
};

/**
 * Send an OTP via SMS
 * @param {string} phoneNumber - Recipient phone number (with country code)
 * @param {string} otp - The OTP to send
 * @returns {Promise<Object>} - Result of the send operation
 */
const sendOTP = async (phoneNumber, otp) => {
  const message = `Your verification code is: ${otp}. Valid for 10 minutes.`;
  return sendSMS(phoneNumber, message);
};

/**
 * Send a password reset SMS
 * @param {string} phoneNumber - Recipient phone number (with country code)
 * @param {string} resetToken - Password reset token
 * @returns {Promise<Object>} - Result of the send operation
 */
const sendPasswordResetSMS = async (phoneNumber, resetToken) => {
  const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
  const message = `To reset your password, click the link: ${resetUrl} (expires in 10 minutes)`;
  return sendSMS(phoneNumber, message);
};

module.exports = {
  sendSMS,
  sendOTP,
  sendPasswordResetSMS,
};
