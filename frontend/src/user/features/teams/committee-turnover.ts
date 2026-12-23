import type {Block,CommitteeArchive,ContentDocument,Region} from '../../../cms/types';

export function startNewCommitteeTerm(document:ContentDocument,region:string,zh:string,en:string,people:Block[],term:string,id:string,archivedAt:string):ContentDocument{
 const label=term.trim();
 if(!label)throw Error('请先填写届别，例如 2025/26 第十六届。');
 if(!people.length)throw Error('现届名单为空，无法换届。');
 const previous:Region={mode:'replace',title:zh,titleEn:en,blocks:structuredClone(people)};
 const archive:CommitteeArchive={id,region,term:label,archivedAt,roster:previous};
 return {...document,committeeArchives:[...(document.committeeArchives||[]),archive],regions:{...document.regions,[region]:{mode:'replace',title:zh,titleEn:en,blocks:[]}}};
}

export function undoCommitteeTurnover(document:ContentDocument,archiveId:string):ContentDocument{
 const archives=document.committeeArchives||[];
 const archive=archives.find(item=>item.id===archiveId);
 if(!archive)throw Error('找不到这一届的备份。');
 if(archives.filter(item=>item.region===archive.region).at(-1)?.id!==archiveId)throw Error('只能撤销这一名单最近一次换届。');
 if(document.regions[archive.region]?.blocks.length)throw Error('新一届已有资料，请先处理新名单，再撤销换届。');
 return {...document,committeeArchives:archives.filter(item=>item.id!==archiveId),regions:{...document.regions,[archive.region]:structuredClone(archive.roster)}};
}
