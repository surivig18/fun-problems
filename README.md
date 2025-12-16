# LeetCodes - TypeScript Test Programs

A Node.js project with TypeScript setup for running test programs.

## Project Structure

```
leetcodes/
├── src/           # TypeScript source files
├── dist/          # Compiled JavaScript output
├── package.json
├── tsconfig.json
└── .gitignore
```

## Setup

Dependencies are already installed. If needed, run:

```bash
npm install
```

## Usage

### Development Mode (with ts-node)
Run TypeScript files directly without compilation:

```bash
npm run dev
```

### Build
Compile TypeScript to JavaScript:

```bash
npm run build
```

### Run Compiled Code
Execute the compiled JavaScript:

```bash
npm start
```

## Creating New Programs

1. Create a new `.ts` file in the `src/` directory
2. Write your TypeScript code
3. Run with `npm run dev` or compile with `npm run build`

## Example

The `src/index.ts` file contains a simple "Hello World" program to get you started.
