const BarometerResult = require('../models/quiz')
const nodemailer = require('nodemailer');
const usermodel = require('../models/user');

const createResult = async (req, res) => {
    try {
        const {
            quizType,
            language,
            answers,
            pillarResults,
            globalEgoPercent,
            globalLovePercent,
            globalProfile
        } = req.body

        const result = await BarometerResult.create({
            user:             req.user?.id || null,
            quizType,
            language,
            answers,
            pillarResults,
            globalEgoPercent,
            globalLovePercent,
            globalProfile
        })

        res.status(201).json({ message: 'Result saved successfully', result })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}


const getResultById = async (req, res) => {
    try {
        const result = await BarometerResult.findById(req.params.id)

        if (!result) {
            return res.status(404).json({ message: 'Result not found' })
        }

        res.status(200).json(result)
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}


const sendReport = async (req, res) => {
    console.log("HEY")
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
              user: process.env.SMTP_EMAIL,
              pass: process.env.SMTP_PASSWORD,
            },
          });
          const { email, results, pdfBase64 } = req.body;
  let user=await usermodel.findById(req.user.id)
  let premiumActive=user.isPremium;
      if (!email || !results) {
        return res.status(400).json({ message: 'Email and results are required' });
      }
  
      const { global, pillarPercents } = results;
  
      const pillarRows = Object.entries(pillarPercents)
        .map(([id, val]) => `
          <tr>
            <td style="padding:8px 12px;border-bottom:1px solid #f0f0f0;">Pillar ${id}</td>
            <td style="padding:8px 12px;border-bottom:1px solid #f0f0f0;">EGO ${val.ego}%</td>
            <td style="padding:8px 12px;border-bottom:1px solid #f0f0f0;">LOVE ${val.love}%</td>
          </tr>`)
        .join('');
  
      
          let mailOptions = {
            from: `"EgoXLove" <${process.env.SMTP_EMAIL}>`,
            to: email,
            subject: '📊 Your EgoXLove Free Report',
            html: `
            <div style="font-family:sans-serif;max-width:600px;margin:auto;padding:32px;background:#f9f8ff;border-radius:16px;">
              <h1 style="color:#1E1B4B;text-align:center;">Your EGO vs LOVE Report</h1>
    
              <div style="display:flex;gap:16px;margin:24px 0;">
                <div style="flex:1;background:#fff;border-radius:12px;padding:20px;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,0.06);">
                  <div style="font-size:36px;font-weight:900;color:#ca8a04;">${global.ego}%</div>
                  <div style="font-size:12px;font-weight:700;color:#ca8a04;margin-top:4px;">🟡 EGO</div>
                </div>
                <div style="flex:1;background:#fff;border-radius:12px;padding:20px;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,0.06);">
                  <div style="font-size:36px;font-weight:900;color:#7c3aed;">${global.love}%</div>
                  <div style="font-size:12px;font-weight:700;color:#7c3aed;margin-top:4px;">💜 LOVE</div>
                </div>
              </div>
    
              <h2 style="color:#1E1B4B;font-size:16px;">📊 Pillar Breakdown</h2>
              <table style="width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden;">
                <thead>
                  <tr style="background:#1E1B4B;color:white;">
                    <th style="padding:10px 12px;text-align:left;">Pillar</th>
                    <th style="padding:10px 12px;text-align:left;">EGO</th>
                    <th style="padding:10px 12px;text-align:left;">LOVE</th>
                  </tr>
                </thead>
                <tbody>${pillarRows}</tbody>
              </table>
    
              <div style="margin-top:32px;text-align:center;">
                <p style="color:#6b7280;font-size:12px;">© 2026 EgoXLove — All rights reserved</p>
              </div>
            </div>
          `,
            
          }   

          if (premiumActive && pdfBase64) {
            mailOptions.attachments = [{
              filename: 'EgoXLove-Report.pdf',
              content: Buffer.from(pdfBase64, 'base64'),
              contentType: 'application/pdf',
            }]
          }

          await transporter.sendMail(mailOptions)
  
      res.status(200).json({ message: 'Report sent successfully' });
    } catch (err) {
        console.log(err.message)
      res.status(500).json({ message: 'Failed to send report', error: err.message });
    }
  };
module.exports = { createResult, getResultById, sendReport }
