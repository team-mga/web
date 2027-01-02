const rotation = [
  'mp_mw3_lookout', 'mp_barn', 'mp_poolday_v2', 'mp_gob_aim_snow',
  'mp_modern_rust', 'mp_showdown', 'mp_blue_wild_west', 'mp_killhouse_2',
  'mp_a3_day', 'mp_poolparty', 'mp_mw3_burn', 'mp_df_killhouse',
  'mp_poolday', 'mp_shipment', 'mp_geometric',
  'mp_rats_sansa_room', 'mp_efa_lake', 'mp_uber', 'mp_bo2cove', 'mp_houses', 'mp_shipment3'
];
const catalog = Object.keys(mapNames).sort((a, b) =>
  mapNames[a].localeCompare(mapNames[b], 'es', { numeric: true })
);
