const fs = require('fs');

let code = fs.readFileSync('app/dashboard/page.tsx', 'utf-8');

// Fix the escaped backticks that caused the syntax error
code = code.replace(/\\`\\\\\${filename}\.xlsx\\`/g, '`${filename}.xlsx`');
code = code.replace(/\\`\\\\\${filename}\.csv\\`/g, '`${filename}.csv`');

// Also try replacing exactly what might have been written
code = code.replace(/\\`\\\${filename}\.xlsx\\`/g, '`${filename}.xlsx`');
code = code.replace(/\\`\\\${filename}\.csv\\`/g, '`${filename}.csv`');

// If it wrote literally \`\${filename}.xlsx\`
code = code.replace("\\`\\${filename}.xlsx\\`", "`\${filename}.xlsx`");
code = code.replace("\\`\\${filename}.csv\\`", "`\${filename}.csv`");

// Fix the spaces Prettier injected in classNames
// e.g., flex items - center gap - 2 px - 4 py - 2 rounded - md text - sm font - medium transition - all
function fixClassNameSpaces(match) {
    return match.replace(/ - /g, '-');
}

// Find classNames that have backticks and spaces around hyphens
code = code.replace(/className=\{`([^`]+)`\}/g, (match, p1) => {
    return 'className={`' + p1.replace(/ - /g, '-') + '`}';
});

fs.writeFileSync('app/dashboard/page.tsx', code, 'utf-8');
console.log('Fixed page.tsx');
