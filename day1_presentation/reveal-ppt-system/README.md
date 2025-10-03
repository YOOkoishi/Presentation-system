# Reveal.js + Pandoc + Markdown PPT System

This project is designed to create presentations using Markdown files, which are then converted to HTML format using Pandoc and displayed with Reveal.js. Below is an overview of the project structure and how to use it.

## Project Structure

```
reveal-ppt-system
├── src
│   ├── presentations
│   │   └── sample.md          # Sample Markdown presentation file
│   ├── themes
│   │   └── custom.css         # Custom CSS for presentation styling
│   └── scripts
│       ├── build.js           # Script to build presentations from Markdown
│       └── serve.js           # Script to serve presentations locally
├── output
│   └── presentations           # Directory for generated presentation files
├── templates
│   └── reveal-template.html    # HTML template for Reveal.js presentations
├── package.json                # NPM configuration file
├── pandoc-config.yaml          # Pandoc configuration file for Markdown conversion
└── README.md                   # Project documentation
```

## Getting Started

### Prerequisites

- Node.js and npm installed on your machine.
- Pandoc installed for converting Markdown to HTML.

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd reveal-ppt-system
   ```

2. Install the required npm packages:
   ```
   npm install
   ```

### Building Presentations

To convert your Markdown files into HTML presentations, run the build script:

```
node src/scripts/build.js
```

This will generate the HTML files in the `output/presentations` directory.

### Serving Presentations

To view your presentations locally, use the serve script:

```
node src/scripts/serve.js
```

This will start a local server, and you can access your presentations in your web browser.

### Customization

- Modify `src/themes/custom.css` to change the appearance of your presentations.
- Update `templates/reveal-template.html` to customize the HTML structure of your presentations.
- Adjust `pandoc-config.yaml` to change the options used during the Markdown conversion.

## Example Presentation

An example Markdown presentation can be found in `src/presentations/sample.md`. You can edit this file to create your own slides.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.