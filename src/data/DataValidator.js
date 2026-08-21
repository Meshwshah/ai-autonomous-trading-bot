/**
 * Validates incoming market-style analytical input.
 * Ensures data is exchange-independent and mathematically sound.
 */
class DataValidator {
  /**
   * Validates the provided data object.
   * @param {Object} data - Input data to validate.
   * @throws {Error} If validation fails.
   */
  static validate(data) {
    if (!data || typeof data !== 'object') {
      throw new Error('Input must be a non-null object');
    }

    // History Validation
    if (!Array.isArray(data.history)) {
      throw new Error('history must be an array');
    }

    if (data.history.length === 0) {
      throw new Error('history cannot be empty');
    }

    for (let i = 0; i < data.history.length; i++) {
      const val = data.history[i];
      if (typeof val !== 'number' || !Number.isFinite(val)) {
        throw new Error(`Invalid value in history at index ${i}: must be a finite number`);
      }
    }

    // Volume Validation (Optional)
    if (data.volume !== undefined) {
      if (!Array.isArray(data.volume)) {
        throw new Error('volume must be an array if provided');
      }
      if (data.volume.length !== data.history.length) {
        throw new Error('volume array length must match history length');
      }
      for (let i = 0; i < data.volume.length; i++) {
        const vol = data.volume[i];
        if (typeof vol !== 'number' || !Number.isFinite(vol) || vol < 0) {
          throw new Error(`Invalid value in volume at index ${i}: must be a non-negative finite number`);
        }
      }
    }

    // Timestamps Validation (Optional)
    if (data.timestamps !== undefined) {
      if (!Array.isArray(data.timestamps)) {
        throw new Error('timestamps must be an array if provided');
      }
      if (data.timestamps.length !== data.history.length) {
        throw new Error('timestamps array length must match history length');
      }
    }

    return true;
  }
}

module.exports = DataValidator;
