fn main(
    target_leverage_bp: u16,
    grid_width_bp: u16,
    dca_frequency_slots: u32,
    pub max_leverage_bp: u16,
    pub min_grid_width_bp: u16,
    pub max_dca_frequency_slots: u32,
) {
    assert(target_leverage_bp <= max_leverage_bp);
    assert(grid_width_bp >= min_grid_width_bp);
    assert(dca_frequency_slots <= max_dca_frequency_slots);
}
