# ATS Resume Checker

**ATS Resume Checker** is a tool designed to help job seekers optimize their resumes for Applicant Tracking Systems (ATS). It parses resumes and checks for compatibility with ATS systems to ensure that resumes are readable and meet the criteria often required for automated filtering.
## Link https://my-ats-resume-checker.vercel.app/  

## Features

- Parse resumes and check for ATS compatibility
- Provides feedback on formatting and structure
- Highlights keywords and skills relevant to the job market
- Supports PDF format for resume input

## Tech Stack

This project uses the following technologies:

- **React**: A JavaScript library for building user interfaces.
- **Google Generative AI API**: Provides AI-based resume analysis (used for understanding and processing resume content).
- **React Markdown**: Allows for rendering Markdown in the application.
- **React PDF to Text**: A library for converting PDF resumes to text for further analysis.

## Installation

To install and run the project locally:

1. Clone the repository:
 
   https://github.com/Adeel-Haider-03/ATS-Resume-Checker.git  
  

2. Navigate to the project directory:
  
   cd ats-resume-checker
 

3. Install the dependencies:
   
   npm install
   

4. Create a `.env` file in the root of the project:

   GEMINI_API_KEY=<your_gemini_api_key>

   Don't add a `VITE_` prefix. Vite puts `VITE_` variables into the public browser code.
   

5. Start the development server:
  
   npx vercel dev

   This runs the frontend and the `api/analyze` function together. `npm run dev` runs only the frontend.

## Deployment

Set `GEMINI_API_KEY` in the Vercel project's environment variables, then redeploy.

## Usage

1. Upload your resume (in PDF format) through the user interface.
2. The tool will parse your resume and perform an ATS compatibility check.
3. Receive feedback on formatting, keyword usage, and other ATS-friendly metrics.


## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/your-feature`).
3. Commit your changes (`git commit -m 'Add some feature'`).
4. Push to the branch (`git push origin feature/your-feature`).
5. Open a pull request.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for more details.
