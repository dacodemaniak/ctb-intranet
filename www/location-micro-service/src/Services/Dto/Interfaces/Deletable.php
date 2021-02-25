<?php
namespace Ctb\Services\Dto\Interfaces;

interface Deletable {
    public function setParamClass(string $entity): self;
    public function isDeletable($entity): bool;
    public function addEntityClass(string $entity, ?string $alias = null): self;
}

