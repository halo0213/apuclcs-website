import test from 'node:test';
import assert from 'node:assert/strict';
import {lastEventDay,selectDashboardEvents,groupSocietyActivities,activityStatus} from '../src/user/features/event-selection.ts';

const event=(id,date,team='',featured=false)=>({id,date,team,featured,category:'活动'});

test('future events and team activities appear without a featured flag',()=>{
  const rows=[event('old','2026-10-05'),event('edited','2027-01-17'),event('group','2026-12-25','diabolo'),event('other','2028年1月4日'),event('last','2025-02-01')];
  const {slides,latest}=selectDashboardEvents(rows,'2026-12-22');
  assert.deepEqual(slides.map(x=>x.id),['group','edited','other']);
  assert.deepEqual(latest.map(x=>x.id),['other','edited','group','old']);
});

test('the three newest past events are used when no current events exist',()=>{
  const rows=[event('a','2025-01-10'),event('b','2026/02/03'),event('c','2026-05-01'),event('d','2025-12-31')];
  assert.deepEqual(selectDashboardEvents(rows,'2026-12-22').slides.map(x=>x.id),['c','b','d']);
});

test('a date range uses its final day; an invalid date does not become current',()=>{
  assert.equal(lastEventDay(event('a','2027-01-17 至 2027-01-20')),'2027-01-20');
  assert.equal(lastEventDay({...event('split','2027-01-17'),endDate:'2027-01-20'}),'2027-01-20');
  assert.equal(activityStatus({...event('split','2027-01-17'),endDate:'2027-01-20'},'2027-01-18'),'ongoing');
  assert.deepEqual(selectDashboardEvents([event('bad','2027-02-31'),event('good','2027-01-17')],'2026-12-22').slides.map(x=>x.id),['good']);
});
test('the event page separates current, future and historical events without treating future as ongoing',()=>{
 const rows=[event('old','2026-12-19'),event('today','2026-12-23'),event('range','2026-12-20 至 2026-12-25'),event('future','2027-02-27'),event('team','2026-12-23','dance')];
 assert.equal(activityStatus({...rows[3],ongoing:true},'2026-12-23'),'upcoming');
 const groups=groupSocietyActivities(rows,'2026-12-23');
 assert.deepEqual(groups.ongoing.map(x=>x.id),['today','range']);
 assert.deepEqual(groups.upcoming.map(x=>x.id),['future']);
 assert.deepEqual(groups.past.map(x=>x.id),['old']);
});
test('the page has no ongoing section when no event is active today',()=>{
 const groups=groupSocietyActivities([event('future','2027-01-18'),event('past','2026-11-20')],'2026-12-23');
 assert.equal(groups.ongoing.length,0);
});

test('society recruitment remains visible in the grouped event page',()=>{
 const groups=groupSocietyActivities([{...event('recruitment','2027-01-18'),category:'招募'},event('team','2027-01-18','dance')],'2026-12-23');
 assert.deepEqual(groups.upcoming.map(x=>x.id),['recruitment']);
});
