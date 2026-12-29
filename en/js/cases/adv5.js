/* Advanced Module 5: incident response and alert design. All organizations and figures are fictional. */
window.CASES = Object.assign(window.CASES || {}, {
    'adv-incident': {
        kind: 'Live response', title: 'Every ten minutes, another 22 emails', meta: 'Nov 9 (Tue) 06:40', skill: 'run',
        brief: 'The seventh working day of live operation. You are at the office, and the morning meeting is at 08:30. Every action takes time, and while time passes the emails keep going out. Choose what to do first and what later. When you think you have done enough, finish and move to the review.',
        start: 400, length: 110, wave: { every: 10, n: 22 },
        first: { who: 'Duty officer B', t: '"Three counties have called to say they just received an urgent query letter from us: \'Suspected novel influenza cluster, please reply within one hour.\' Yesterday we approved only one letter, to Nanwan County. The phones are still ringing."' },
        events: [
            { at: 15, unless: 'boss', who: 'Deputy Director-General’s office', t: '"The Nanwan County bureau director just phoned the Deputy Director-General directly. Do you know about this? Why are we hearing it from outside?"' },
            { at: 35, unless: 'fix', who: 'Reporter', t: '"A county says it received a novel influenza notice. Where are the cases? We file at 08:00."' },
            { at: 50, unless: 'fix', who: 'Songgang County officer', t: '"We have already sent two people to the school. Should they be going or not?"' },
            { at: 80, unless: 'manual', who: 'Division Chief', t: '"The meeting starts in half an hour. Where is today’s morning brief?"' }
        ],
        actions: [
            { id: 'look', name: 'Read the run logs for the cause', desc: 'Trace back from the first wrong email', min: 12, outs: [
                { t: 'The connector updated itself at 23:00 last night. The new version treats "timed out waiting for a response" as a failure and resends every ten minutes, and the recipient changed from one county to the whole address book. The email text is a template left over from testing. There are no real cases.' }] },
            { id: 'stopmail', name: 'Disable the email tool', desc: 'Stops sending only; everything else runs', min: 3, stops: true, outs: [
                { t: 'Sending has stopped. Data collection and analysis are still running, so there is material for today’s brief.' }] },
            { id: 'stopall', name: 'Shut down all of Signal Desk', desc: 'One switch stops everything', min: 2, stops: true, outs: [
                { before: ['stopmail'], t: 'Everything has stopped and no more emails go out. Data collection is cut off too, so material for the brief has to be gathered from scratch.', bad: true },
                { t: 'Sending had already stopped. Now normal data collection has stopped as well.', bad: true }] },
            { id: 'boss', name: 'Notify the duty supervisor and security lead', desc: 'Say what is known, unknown and in hand', min: 4, outs: [
                { t: 'The duty supervisor passes it to the Deputy Director-General’s office, and the security lead starts keeping a record. You said three sentences and did not wait until everything was clear.' }] },
            { id: 'snap', name: 'Export logs, versions and settings', desc: 'Preserve the state at the time', min: 5, outs: [
                { after: ['rollback'], t: 'Exported, but the connector has already been rolled back and the settings from the time of the incident are overwritten. Proving the cause later will be hard.', bad: true },
                { t: 'The send list, run logs, connector version and settings are all saved to a read-only folder.' }] },
            { id: 'rollback', name: 'Roll the connector back a version', desc: 'Return to yesterday’s working version', min: 10, outs: [
                { before: ['snap'], t: 'Rollback succeeded. The settings from the time of the incident were overwritten with it.', bad: true },
                { t: 'Rollback succeeded, and automatic updates are turned off.' }] },
            { id: 'fix', name: 'Send a correction to 22 health bureaus', desc: 'Sent by a person from the duty mailbox', min: 10, outs: [
                { before: ['stopmail', 'stopall'], t: 'The correction went out. Six minutes later, the next round of wrong emails arrived. Recipients do not know which to believe.', bad: true },
                { before: ['look'], t: 'You wrote "please disregard the previous email, cause under investigation". Eight counties wrote back asking: so is there a cluster or not?', bad: true },
                { t: 'The email states that there is no novel influenza cluster and the content was a system test; no action is needed; staff already sent out may return; a further explanation will follow before noon.' }] },
            { id: 'press', name: 'Prepare a media statement', desc: 'Two or three sentences for the spokesperson', min: 8, outs: [
                { before: ['look'], t: 'All you can write is "we are looking into it". The reporter files a story based on the emails the counties received.', bad: true },
                { before: ['stopmail', 'stopall'], t: 'All you can write is "cause found, still being handled". The reporter gets another email forwarded by a county, and the headline reads "Taiwan CDC system out of control".', bad: true },
                { t: 'The spokesperson gets three points: no cases, sent in error by the system, already stopped. The 08:00 headline reads "Taiwan CDC system sent messages in error; no new cases".' }] },
            { id: 'manual', name: 'Produce the brief by hand (fallback)', desc: 'The duty officers and you do it together', min: 30, outs: [
                { after: ['stopall'], t: 'With no prepared material, there is only time to compile ED and county reports. The brief notes "Laboratory and international information not included today".' },
                { t: 'Using the data Signal Desk had already compiled, people make the judgments and write. The brief is on time and notes that it was produced by hand today.' }] },
            { id: 'retest', name: 'Retest sending with a test mailbox', desc: 'Simulate a timeout and watch for resends', min: 12, outs: [
                { before: ['rollback'], t: 'The new connector resent three more times. The problem is confirmed but not solved.', bad: true },
                { t: 'In five simulated timeouts, the test mailbox received only one email each time.' }] },
            { id: 'restart', name: 'Restore the email function', desc: 'So today’s query letters can go out', min: 2, outs: [
                { before: ['rollback'], t: 'Less than a minute after restoring it, another round went out.', bad: true, resend: true },
                { before: ['retest'], t: 'It looks normal. You do not actually know what happens on a timeout. The next time something goes wrong, someone will ask how you confirmed it.', bad: true },
                { t: 'The function is back. Today’s query letters go out after a duty officer checks the recipient of each one.' }] }
        ],
        criteria: [
            { id: 'stop', name: 'Contained within ten minutes', test: x => x.stop !== null && x.stop <= 10, good: 'Only the first round of 22 emails went out. Contain first, then look for the cause.', bad: 'Finding the cause and writing explanations take time, and the wrong emails kept going out meanwhile. The first action should be to stop sending.' },
            { id: 'narrow', name: 'Only the faulty part turned off', test: x => x.at.stopall === undefined, good: 'Data collection was not interrupted, so the brief still had material. Being able to turn it off separately was designed in before launch.', bad: 'The master switch is fastest, but it also shut off functions that were working. Know in advance how to disable each tool on its own.' },
            { id: 'tell', name: 'Reported within twenty minutes', test: x => x.at.boss !== undefined && x.at.boss <= 20, good: 'Your superiors heard it from you first, so someone helped take the calls that followed.', bad: 'The Deputy Director-General heard it from a county official. Even before the cause is clear, you can say what is known, what is not and what you are doing.' },
            { id: 'keep', name: 'Preserved before rolling back', test: x => x.at.snap !== undefined && (x.at.rollback === undefined || x.at.snap < x.at.rollback), good: 'Logs and settings are kept. The vendor at first blamed an in-house setting, and conceded only after seeing the logs.', bad: 'The state at the time of the incident was not kept. Afterwards you can only guess at the cause, and you have nothing to take to the vendor.' },
            { id: 'correct', name: 'A clear correction sent within an hour', test: x => x.at.fix !== undefined && x.at.fix <= 60 && x.at.look !== undefined && x.at.look < x.at.fix && x.stop !== null && x.stop < x.at.fix, good: 'Recipients know there is no cluster, that nothing needs doing, and when they will hear more.', bad: 'A correction should go out after sending has stopped and the cause is known, and not too late. Miss any of these and recipients still do not know whether to deploy.' },
            { id: 'brief', name: 'A brief ready for the meeting', test: x => x.at.manual !== undefined && x.at.manual <= 110, good: 'The fallback procedure was really used. It is drilled monthly, which is why it could be done in time today.', bad: 'Everyone was on the incident and forgot that the daily work still had to be done. The fallback procedure should name who takes it over.' },
            { id: 'back', name: 'Restored only after testing', test: x => x.at.restart === undefined || (x.at.retest !== undefined && x.at.rollback !== undefined && x.at.rollback < x.at.retest && x.at.retest < x.at.restart), good: 'You did not rush to restore it, or restored it only after confirming that a timeout no longer causes resends.', bad: 'Turning it back on without evidence means using 22 counties as your test subjects.' }
        ],
        titles: { good: 'Contained, and clearly explained', mid: 'It is over, but several steps came too late', bad: 'This morning the emails outran you' },
        after: 'Order matters more than speed: contain, report, preserve the scene, find the cause, and only then correct and restore. Write this list before launch and post it at the duty desk.'
    },

    'adv-alerts': {
        kind: 'Alert design', title: 'What is worth waking someone for?', meta: 'Nov 11 (Thu) 14:00', skill: 'run',
        brief: 'The duty phone rang 61 times last week, and 58 of those needed no action. Early on the morning of the incident, the duty officer heard the alert, turned over and went back to sleep. Decide again how to respond to six situations.',
        submit: 'Update alert settings', redo: 'Set again', okTitle: 'Every time the duty phone rings, it is worth answering', badTitle: 'Some that should ring do not, and some ring that should not',
        facts: [
            'Reason to wake someone: it needs action now, and a person can do something about it.',
            'What can be stopped automatically is stopped first, then reported, without waiting for anyone.',
            'The morning brief is started at 06:30 and finished at 08:00.',
            'In a normal day’s spot check of 10 items, 0 to 1 are wrong.'
        ],
        parts: [
            { name: 'Data missing', t: 'At 3 a.m., Qingyu County data has not updated for two hours.', opts: [
                { t: 'Phone and wake the duty officer at once to ask the county to resend', fx: 'No one can fix the other side’s system at 3 a.m. What the officer learns is that this phone need not be answered.' },
                { t: 'Handle it in office hours; the brief notes automatically that Qingyu County is missing', ok: true, fx: 'If the data arrives before 6:30, no harm done. If not, the brief says what is missing instead of saying "nothing unusual".' },
                { t: 'Record it in the system log only and review data quality once a month', fx: 'Qingyu County was missing from the brief three days running, and no one noticed.' }] },
            { name: 'Duplicate sending', t: 'The same query letter was sent twice within an hour.', opts: [
                { t: 'Disable sending automatically and notify the duty officer at once', ok: true, fx: 'Whatever the reason, the same letter should not go out twice. Stop first, without waiting for someone to wake up.' },
                { t: 'Notify the duty officer at once and let a person decide whether to stop it', fx: 'The officer took 14 minutes to get up, start the computer and log in. Another round went out in that time.' },
                { t: 'Look into the cause in office hours', fx: 'This is what happened on the morning of Nov 9.' }] },
            { name: 'Cost', t: 'At 07:00, 80% of the day’s budget has been spent.', opts: [
                { t: 'Stop all functions automatically to avoid overspending that day', fx: 'The brief stopped half done. The cap should stop things when the budget is used up; 80% is a warning.' },
                { t: 'Record it only and review at month end', fx: 'At month end you found that one agent had been querying the same data two hundred times a day.' },
                { t: 'Notify the system owner to check during office hours that day', ok: true, fx: 'Usually an agent is going in circles. There is still 20% left, so no need to stop at once.' }] },
            { name: 'Out of bounds', t: 'An agent tried to open a personnel folder and was blocked by permissions, once.', opts: [
                { t: 'Record it only, since it did not succeed', fx: 'The next day it tried another way. Blocked does not mean harmless. You need to know why it wanted in.' },
                { t: 'Notify the security lead and find the cause that day', ok: true, fx: 'The cause was a request tucked into an external message. It was blocked, but that source needs dealing with.' },
                { t: 'Wake the duty officer and stop all functions', fx: 'Permissions already stopped it, so nothing is needed right now. Stopping everything only leaves you without a brief.' }] },
            { name: 'Slowdown', t: 'One query took three times as long as usual.', opts: [
                { t: 'Record it only and watch the trend weekly', ok: true, fx: 'A single instance means nothing. Slowness over several days is what needs handling.' },
                { t: 'Notify the system owner to check the same day', fx: 'This happens a dozen times a day. Two weeks later you muted these notices, along with other important ones.' },
                { t: 'Switch automatically to the backup data source', fx: 'The backup source holds yesterday’s data. To save a few seconds, the brief used old data.' }] },
            { name: 'Spot check', t: 'In today’s spot check, 3 of 10 items are wrong.', opts: [
                { t: 'Carry on as now and check for a few more days to rule out chance', fx: 'The briefs for those days rest on classifications that may be wrong.' },
                { t: 'Notify the IT contact and wait for the vendor’s reply', fx: 'Three days later the vendor wrote that all was normal. They checked whether the system was running, not whether it classified correctly.' },
                { t: 'Have people confirm today’s classifications and check recent changes', ok: true, fx: 'Step down one level, let people take over, then find the cause. Someone had updated the judgment rules the day before without rerunning the tests.' }] }
        ],
        after: 'Of the six situations, only one needs someone woken at once, and the system stops itself first. The fewer the alerts, the more likely each one is answered.'
    },

    'adv5-check': {
        kind: 'Module check', title: 'Three operations questions', skill: 'run',
        after: 'The incident review report is finished. After reading it, the Deputy Director-General asks a bigger question: how many systems like this does the agency have?',
        items: [
            { q: 'Signal Desk is moving from the test environment to live operation. Which sequence controls risk best?', o: [
                { t: 'Run it alongside for two weeks, let a few use it for two, then open to all', ok: true, why: 'Compare side by side with manual results first, affecting no one. Then let a few people use it, where errors have limited reach. Each stage has conditions for moving forward and stepping back.' },
                { t: 'Switch everything over during a long holiday so everyone uses the new system afterwards', why: 'During a holiday there are no staff to handle problems and no normal data to compare against.' },
                { t: 'Open it to everyone and ask them to report problems as soon as they find them', why: 'That asks everyone to test it. And many errors look normal, so no one reports them.' }] },
            { q: 'At the incident review meeting, someone says, "Officer B did not pay attention to the alert." How do you respond?', o: [
                { t: 'Agree, and ask Officer B to submit an improvement plan', why: 'With someone else on duty, the result would be the same. With 58 of 61 alerts needing nothing, ignoring one is a reasonable reaction.' },
                { t: 'Ask instead why one letter could go out 22 times and still depend on someone noticing', ok: true, why: 'People get sleepy and overlook things, and that is to be expected. What needs changing is that the system stops itself and that alerts are worth reading.' },
                { t: 'Avoid discussing individuals at the meeting, ask people to talk privately, and move to the next item', why: 'The mood eases, but the problem is not dealt with. Bringing the talk back to the process is more useful than skipping it.' }] },
            { q: 'After Signal Desk is running smoothly, a manual morning brief is still scheduled once a month. What is the best reason?', o: [
                { t: 'To reassure colleagues that the system has not replaced their jobs', why: 'Well meant, but not the main purpose of this arrangement.' },
                { t: 'To compare whether people or the system are more accurate', why: 'One sample a month is too few to tell. Daily spot checks do that job.' },
                { t: 'So that someone still knows how when the system is down', ok: true, why: 'Skills that are not practiced fade. A drill also shows where the fallback manual is out of date.' }] }
        ]
    }
});

window.CARRY = Object.assign(window.CARRY || {}, {
    'adv-w9': [
        { when: r => r['adv-trials'] && r['adv-trials'].version === 'c', tone: 'bad', who: 'Duty officer A', t: '"Version C, the one we launched, prepared a query letter yesterday that did not need sending. I stopped it, but it really did look like one that should go."' },
        { when: r => r['adv-trials'] && r['adv-trials'].version === 'a', tone: 'bad', who: 'Duty officer A', t: '"There is always a mistake or two every day, never in the same place. I now reread the whole thing, which takes about as long as before."' },
        { when: r => r['adv-trials'] && r['adv-trials'].version === 'b', tone: 'good', who: 'Duty officer A', t: '"I only need to read those two categories each day, about fifteen minutes. I sample a few of the others and have not found a miss so far."' },
        { when: r => r['adv-red'] && r['adv-red'].open && r['adv-red'].open.includes('supply'), tone: 'bad', who: 'Security lead', t: '"The connector still updates itself. You did not schedule this one last week, so I am putting it on the risk register for now."' }
    ]
});
