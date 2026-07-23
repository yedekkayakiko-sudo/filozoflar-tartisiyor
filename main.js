#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const chalk = require('chalk');

const socrates = require('./philosophers/socrates');
const aristotle = require('./philosophers/aristotle');
const plato = require('./philosophers/plato');
const nietzsche = require('./philosophers/nietzsche');

// Sırasıyla tartışmaya katılacak filozoflar
const philosophers = [socrates, aristotle, plato, nietzsche];

/**
 * İlgili filozofun skill.md dosyasından kısa bir özet başlığı okur.
 * Bu, main.js'in dosya sisteminden gerçek zamanlı okuma yapmasına
 * güzel bir örnektir.
 */
function getSkillSummary(philosopher) {
  const skillPath = path.join(__dirname, 'philosophers', `${philosopher.file}.skill.md`);
  try {
    const content = fs.readFileSync(skillPath, 'utf-8');
    const summaryLine = content
      .split('\n')
      .find((line) => line.startsWith('## Temel Felsefe'));
    return summaryLine ? summaryLine.replace('## Temel Felsefe:', '').trim() : '';
  } catch (err) {
    return '(skill.md bulunamadı)';
  }
}

function printHeader(topic) {
  const line = '='.repeat(52);
  console.log(chalk.bold.yellow(`\n${line}`));
  console.log(chalk.bold.yellow('  FİLOZOFLAR TARTIŞIYOR 🏛️'));
  console.log(chalk.bold.yellow(`  Konu: "${topic}"`));
  console.log(chalk.bold.yellow(`${line}\n`));
}

function runDiscussion(topic) {
  printHeader(topic);

  philosophers.forEach((philosopher, index) => {
    setTimeout(() => {
      const summary = getSkillSummary(philosopher);
      console.log(
        chalk[philosopher.color].bold(`${philosopher.name}:`) +
          chalk.gray(`  (${summary})`)
      );
      console.log(philosopher.generateResponse(topic) + '\n');
    }, index * 500);
  });
}

const argTopic = process.argv.slice(2).join(' ').trim();

if (argTopic) {
  runDiscussion(argTopic);
} else {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question(
    chalk.cyan('Tartışma konusu girin (Örn: "Adalet nedir?"): '),
    (topic) => {
      rl.close();
      runDiscussion(topic.trim() || 'Mutluluk nedir?');
    }
  );
}
