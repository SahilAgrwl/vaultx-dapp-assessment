// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * ┌────────────────────────────────────────────────────────────┐
 * │  VaultXTreasuryLedger          vaultx.io  ©2025            │
 * ├────────────────────────────────────────────────────────────┤
 * │  Standalone ledger for recording VaultX treasury           │
 * │  allocation categories and off-chain accounting            │
 * │  references (URI + hash).                                  │
 * │                                                            │
 * │  Owner-only writes:                                        │
 * │    createAllocationRecord()  — append a new record         │
 * │    updateAllocationStatus()  — activate / deactivate       │
 * │                                                            │
 * │  Independent of the token, presale, and asset registry.    │
 * │  Records amounts for accounting only — holds no funds.     │
 * └────────────────────────────────────────────────────────────┘
 */

// ─────────────────────────────────────────────────────────────
//  VaultXTreasuryLedger
// ─────────────────────────────────────────────────────────────

contract VaultXTreasuryLedger {
    // ── Ownership (immutable deployer owner) ──
    address public immutable owner;

    // ── Types ──
    struct AllocationRecord {
        string category;
        uint256 amount;
        string referenceURI;
        bytes32 referenceHash;
        uint256 createdAt;
        bool active;
    }

    // ── Storage ──
    AllocationRecord[] public allocationRecords;

    // ── Errors ──
    error NotOwner();
    error EmptyCategory();
    error InvalidAmount();
    error RecordDoesNotExist(uint256 recordId);

    // ── Events ──
    event AllocationRecordCreated(uint256 indexed recordId, string category, uint256 amount, bytes32 referenceHash);
    event AllocationRecordStatusUpdated(uint256 indexed recordId, bool active);

    // ── Modifiers ──
    modifier onlyOwner() {
        if (msg.sender != owner) revert NotOwner();
        _;
    }

    modifier recordExists(uint256 recordId) {
        if (recordId >= allocationRecords.length) revert RecordDoesNotExist(recordId);
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    // ─────────────────────────────────────────────────────────
    //  Owner actions
    // ─────────────────────────────────────────────────────────

    /**
     * @notice Append a new treasury allocation record.
     * @param category      Non-empty allocation label (e.g. "Treasury Reserve").
     * @param amount        Allocation amount (accounting units); must be greater than 0.
     * @param referenceURI  Off-chain reference location (e.g. an IPFS/HTTPS URI).
     * @param referenceHash Hash of the off-chain reference document.
     * @return recordId      Index of the newly created record.
     */
    function createAllocationRecord(
        string calldata category,
        uint256 amount,
        string calldata referenceURI,
        bytes32 referenceHash
    ) external onlyOwner returns (uint256 recordId) {
        if (bytes(category).length == 0) revert EmptyCategory();
        if (amount == 0) revert InvalidAmount();

        recordId = allocationRecords.length;
        allocationRecords.push(
            AllocationRecord({
                category: category,
                amount: amount,
                referenceURI: referenceURI,
                referenceHash: referenceHash,
                createdAt: block.timestamp,
                active: true
            })
        );

        emit AllocationRecordCreated(recordId, category, amount, referenceHash);
    }

    /**
     * @notice Activate or deactivate an existing allocation record.
     * @param recordId Index of the record to update.
     * @param active   New active status.
     */
    function updateAllocationStatus(uint256 recordId, bool active) external onlyOwner recordExists(recordId) {
        allocationRecords[recordId].active = active;
        emit AllocationRecordStatusUpdated(recordId, active);
    }

    // ─────────────────────────────────────────────────────────
    //  Views
    // ─────────────────────────────────────────────────────────

    /// @notice Return a single allocation record by id.
    function getAllocationRecord(uint256 recordId)
        external
        view
        recordExists(recordId)
        returns (AllocationRecord memory)
    {
        return allocationRecords[recordId];
    }

    /// @notice Total number of allocation records created.
    function getAllocationRecordCount() external view returns (uint256) {
        return allocationRecords.length;
    }
}
